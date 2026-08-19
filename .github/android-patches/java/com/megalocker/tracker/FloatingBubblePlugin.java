package com.megalocker.tracker;

import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "FloatingBubble")
public class FloatingBubblePlugin extends Plugin {

    @PluginMethod
    public void checkPermission(PluginCall call) {
        boolean hasPermission = Build.VERSION.SDK_INT < Build.VERSION_CODES.M || Settings.canDrawOverlays(getContext());
        JSObject ret = new JSObject();
        ret.put("hasPermission", hasPermission);
        call.resolve(ret);
    }

    @PluginMethod
    public void requestPermission(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && !Settings.canDrawOverlays(getContext())) {
            Intent intent = new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getContext().getPackageName()));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
        }
        call.resolve();
    }

    @PluginMethod
    public void showBubble(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && !Settings.canDrawOverlays(getContext())) {
            call.reject("Permission not granted");
            return;
        }
        
        int lives = call.getInt("lives", 0);
        Intent intent = new Intent(getContext(), FloatingBubbleService.class);
        intent.putExtra("lives", lives);
        getContext().startService(intent);
        call.resolve();
    }

    @PluginMethod
    public void hideBubble(PluginCall call) {
        Intent intent = new Intent(getContext(), FloatingBubbleService.class);
        getContext().stopService(intent);
        call.resolve();
    }

    @PluginMethod
    public void updateLives(PluginCall call) {
        int lives = call.getInt("lives", 0);
        Intent intent = new Intent(FloatingBubbleService.ACTION_UPDATE_LIVES);
        intent.putExtra("lives", lives);
        getContext().sendBroadcast(intent);
        call.resolve();
    }
}
