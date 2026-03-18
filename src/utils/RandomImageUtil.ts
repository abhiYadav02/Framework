import { createCanvas } from 'canvas';
import fs from 'fs';

export class RandomImageUtil {

    /**
     * Generates a random image and saves it locally.
     * @returns The file path of the generated image.
     */
    public static generateRandomImage(): string {
        const dir = 'src/test-data/images';
        if (fs.existsSync(dir)) {
            fs.readdirSync(dir)
                .filter(f => f.startsWith('temp-') && f.endsWith('.png'))
                .forEach(f => fs.unlinkSync(`${dir}/${f}`));
        }
        const canvas = createCanvas(200, 200);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
        ctx.fillRect(0, 0, 200, 200);
        const filePath = `${dir}/temp-${Date.now()}.png`;
        fs.writeFileSync(filePath, canvas.toBuffer());
        return filePath;
    }
}