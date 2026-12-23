// utils/shrink-image.ts
// The web image picker ignores `quality` and returns the original file, which
// can be bigger than the server's 5mb limit. So on web we resize it ourselves.
export function shrinkImageOnWeb(uri: string, maxSize = 600): Promise<string> {
    return new Promise((resolve, reject) => {
        const image = new window.Image();
        image.onload = () => {
            const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(image.width * scale);
            canvas.height = Math.round(image.height * scale);
            canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/jpeg", 0.7));
        };
        image.onerror = () => reject(new Error("Could not read the image"));
        image.src = uri;
    });
}
