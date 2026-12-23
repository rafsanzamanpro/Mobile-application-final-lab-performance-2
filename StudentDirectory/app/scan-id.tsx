// app/scan-id.tsx — QR scanner screen for the Student ID
import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useRef } from "react";
import { ActivityIndicator, Linking, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useScan } from "@/context/scan-context";

const ID_PATTERN = /^\d{2}-\d{5}-\d$/; 



function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/add-student"); 
    

}

export default function ScanIdScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const { setScannedId } = useScan();



    const hasScanned = useRef(false);

    const handleScan = ({ data }: { data: string }) => {
        const value = data.trim();
        if (hasScanned.current || !ID_PATTERN.test(value)) return;
        hasScanned.current = true;
        setScannedId(value);
        goBack();
    };

    // permission is null while the status is being read
    if (!permission) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#0D9488" />
            </View>
        );
    }

    if (!permission.granted) {
        const isBlocked = !permission.canAskAgain;
        return (
            <View style={styles.center}>
                <Text style={styles.message}>
                    {isBlocked ? "Camera access is turned off. Allow it in your device or browser settings to scan your ID." : "Camera access is needed to scan your Student ID."}
                </Text>
                {!isBlocked && (
                    <Pressable style={styles.button} onPress={requestPermission}>
                        <Text style={styles.buttonText}>Allow Camera</Text>
                    </Pressable>
                )}
                {isBlocked && Platform.OS !== "web" && (
                    <Pressable style={styles.button} onPress={() => Linking.openSettings()}>
                        <Text style={styles.buttonText}>Open Settings</Text>
                    </Pressable>
                )}
                <Pressable style={styles.button} onPress={goBack}>
                    <Text style={styles.buttonText}>Go Back</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            <CameraView style={styles.camera} facing="back" barcodeScannerSettings={{ barcodeTypes: ["qr"] }} onBarcodeScanned={handleScan} />
            <View style={styles.footer}>
                <Text style={styles.hint}>Point the camera at a QR code of a Student ID (e.g. 22-12345-1)</Text>
                <Pressable style={styles.button} onPress={goBack}>
                    <Text style={styles.buttonText}>Cancel</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: "#000000" },
    camera: { flex: 1 },
    footer: { padding: 20, gap: 12, alignItems: "center", backgroundColor: "#FFFFFF" },
    hint: { fontSize: 13, color: "#64748B", textAlign: "center" },
    center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, gap: 12, backgroundColor: "#FFFFFF" },
    message: { fontSize: 14, color: "#0D1F4E", textAlign: "center" },
    button: { backgroundColor: "#0D9488", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
    buttonText: { color: "#FFFFFF", fontWeight: "700", fontSize: 13 },
});
