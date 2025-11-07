Running `yarn repl` fails with the following error:

```
Error: No capability found in given config file with the provided capability indexed/named property: foobar. Please check the capability in your wdio config file.
```

This can be fixed by patching `@wdio/cli`

```diff
diff --git a/node_modules/@wdio/cli/build/index.js b/node_modules/@wdio/cli/build/index.js
index 56874e7..aefe5b0 100644
--- a/node_modules/@wdio/cli/build/index.js
+++ b/node_modules/@wdio/cli/build/index.js
@@ -424,7 +424,7 @@ async function getCapabilities(arg) {
     let requiredCaps = config3.getCapabilities();
     requiredCaps = // multi capabilities
     requiredCaps[parseInt(arg.capabilities, 10)] || // multiremote
-    requiredCaps[arg.capabilities];
+    requiredCaps[arg.capabilities].capabilities;
     const requiredW3CCaps = pickBy(requiredCaps, (_, key) => CAPABILITY_KEYS.includes(key) || key.includes(":"));
     if (!Object.keys(requiredW3CCaps).length) {
       throw Error(`No capability found in given config file with the provided capability indexed/named property: ${arg.capabilities}. Please check the capability in your wdio config file.`);
```
