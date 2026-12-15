package com.subha.brainchallenge;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.os.Build;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.auth.api.signin.GoogleSignIn;
import com.google.android.gms.auth.api.signin.GoogleSignInAccount;
import com.google.android.gms.auth.api.signin.GoogleSignInClient;
import com.google.android.gms.auth.api.signin.GoogleSignInOptions;
import com.google.android.gms.common.api.ApiException;
import com.google.android.gms.tasks.Task;
import java.security.MessageDigest;

@CapacitorPlugin(name = "GoogleAuthFallback")
@SuppressWarnings("deprecation")
public class GoogleAuthFallbackPlugin extends Plugin {

    @PluginMethod
    public void signInWithLegacyGoogle(PluginCall call) {
        String webClientId = call.getString("webClientId");
        if (webClientId == null || webClientId.trim().isEmpty()) {
            call.reject("Missing webClientId");
            return;
        }

        Activity activity = getActivity();
        if (activity == null || activity.isFinishing() || activity.isDestroyed()) {
            call.reject("Activity unavailable for Google Sign-In");
            return;
        }

        GoogleSignInOptions gso = new GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN)
            .requestIdToken(webClientId.trim())
            .requestEmail()
            .build();

        GoogleSignInClient client = GoogleSignIn.getClient(activity, gso);
        client.signOut().addOnCompleteListener(task -> activity.runOnUiThread(() -> {
            if (activity.isFinishing() || activity.isDestroyed()) {
                call.reject("Activity unavailable for Google Sign-In");
                return;
            }
            Intent signInIntent = client.getSignInIntent();
            startActivityForResult(call, signInIntent, "handleLegacySignInResult");
        }));
    }

    @ActivityCallback
    private void handleLegacySignInResult(PluginCall call, ActivityResult result) {
        if (call == null) {
            return;
        }

        Intent data = result != null ? result.getData() : null;
        if (data == null) {
            if (result != null && result.getResultCode() == Activity.RESULT_CANCELED) {
                call.reject("Google Sign-In cancelled by user", "USER_CANCELLED");
            } else {
                call.reject("Google Sign-In returned no data | pkg=" + getContext().getPackageName() + " | appSHA1=" + getSigningDigest("SHA-1"));
            }
            return;
        }

        Task<GoogleSignInAccount> task = GoogleSignIn.getSignedInAccountFromIntent(data);
        try {
            GoogleSignInAccount account = task.getResult(ApiException.class);
            String idToken = account != null ? account.getIdToken() : null;
            if (idToken == null || idToken.isEmpty()) {
                call.reject("No ID token received from Google | pkg=" + getContext().getPackageName() + " | appSHA1=" + getSigningDigest("SHA-1"));
                return;
            }
            JSObject ret = new JSObject();
            ret.put("idToken", idToken);
            ret.put("email", account.getEmail());
            ret.put("displayName", account.getDisplayName());
            call.resolve(ret);
        } catch (ApiException e) {
            int code = e.getStatusCode();
            if (code == 12501) {
                call.reject("Google Sign-In cancelled by user", "USER_CANCELLED");
                return;
            }
            call.reject(
                "Google Sign-In error [" + code + "]: " + e.getMessage()
                    + " | pkg=" + getContext().getPackageName()
                    + " | appSHA1=" + getSigningDigest("SHA-1")
            );
        } catch (Exception e) {
            call.reject("Google Sign-In failed: " + e.getMessage() + " | appSHA1=" + getSigningDigest("SHA-1"));
        }
    }

    @PluginMethod
    public void signOut(PluginCall call) {
        Activity activity = getActivity();
        if (activity == null) {
            call.resolve();
            return;
        }
        GoogleSignInOptions gso = new GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN).build();
        GoogleSignIn.getClient(activity, gso).signOut().addOnCompleteListener(task -> call.resolve());
    }

    @PluginMethod
    public void getAppSignatureInfo(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("packageName", getContext().getPackageName());
        ret.put("sha1", getSigningDigest("SHA-1"));
        ret.put("sha256", getSigningDigest("SHA-256"));
        call.resolve(ret);
    }

    private String getSigningDigest(String algorithm) {
        try {
            Context ctx = getContext();
            PackageManager pm = ctx.getPackageManager();
            String pkg = ctx.getPackageName();
            Signature[] signatures = null;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                PackageInfo info = pm.getPackageInfo(pkg, PackageManager.GET_SIGNING_CERTIFICATES);
                if (info.signingInfo != null) {
                    signatures = info.signingInfo.getApkContentsSigners();
                }
            } else {
                PackageInfo info = pm.getPackageInfo(pkg, PackageManager.GET_SIGNATURES);
                signatures = info.signatures;
            }
            if (signatures != null && signatures.length > 0) {
                MessageDigest md = MessageDigest.getInstance(algorithm);
                byte[] digest = md.digest(signatures[0].toByteArray());
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < digest.length; i++) {
                    if (i > 0) {
                        sb.append(':');
                    }
                    sb.append(String.format("%02X", digest[i]));
                }
                return sb.toString();
            }
        } catch (Exception ignored) {
        }
        return "unknown";
    }
}
