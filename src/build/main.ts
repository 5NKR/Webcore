import { WebcoreGifCategoryHandle, WebcoreGifEntry, WebcoreGifHandle, } from "../index";
import { Dirent, readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from "fs";
import { join, basename } from "path";

class Main {
    public static run(): Main {
        return new Main();
    }

    private readonly gifsPath: string;
    private readonly binOutPath: string;

    private readonly entries: Array<WebcoreGifEntry>;
    private readonly base64Entries: Record<string, string>;

    private constructor() {
        this.gifsPath = join('lib', 'img', 'gif');
        this.binOutPath = join('lib', 'bin', 'webcore.bin');
        this.entries = [];
        this.base64Entries = {};
        this.initialize();
    }

    private initialize(): void {
        const files: Array<Dirent> = readdirSync(this.gifsPath, {
            withFileTypes: true,
            recursive: true,
            encoding: 'utf8'
        }).filter((file: Dirent): boolean => file.isFile() && file.name.endsWith('.gif'));

        files.forEach((file: Dirent) => {
            const entry: WebcoreGifEntry = {
                id: files.indexOf(file),
                name: file.name.substring(0, file.name.lastIndexOf('.')) as WebcoreGifHandle,
                href: join(file.parentPath, file.name),
                category:
                        (file.parentPath.includes('hypnospace')
                                ? 'hypnospace:' + file.parentPath.substring(file.parentPath.lastIndexOf('/') + 1)
                                : 'webcore:' + file.parentPath.substring(file.parentPath.lastIndexOf('/') + 1)
                        ) as WebcoreGifCategoryHandle
            };
            this.entries.push(entry);
            this.base64Entries[entry.name] = readFileSync(join(process.cwd(), entry.href)).toString('base64');
        });

        this.start();
    }

    public start(): void {
        if (existsSync('.tmp')) {
            rmSync('.tmp', { recursive: true, force: true });
        }

        mkdirSync('.tmp');
        mkdirSync('.tmp/base64');
        mkdirSync('.tmp/metadata');

        for (const metadata of this.entries) {
            writeFileSync(
                    join('.tmp', 'metadata', metadata.name),
                    JSON.stringify(metadata, null, 4)
            );
        }

        for (const b64 of Object.keys(this.base64Entries).flat()) {
            writeFileSync(
                    join('.tmp', 'base64', b64),
                    this.base64Entries[b64]
            );
        }

        this.compileBinaryFile().finally(() =>
                rmSync('.tmp', { recursive: true, force: true })
        );
    }

    public async compileBinaryFile(): Promise<Uint8Array> {
        const files: Record<'Metadata' | 'Base64', Record<string, string>> = {
            ['Metadata']: {},
            ['Base64']: {}
        };
        const metadataFiles: Record<string, string> = Object.fromEntries(
                readdirSync('.tmp/metadata')
                        .map(p => join('.tmp', 'metadata', p))
                        .map(p => [basename(p), readFileSync(p, 'utf8')])
        );
        const base64Files: Record<string, string> = Object.fromEntries(
                readdirSync('.tmp/base64')
                        .map(p => join('.tmp', 'base64', p))
                        .map(p => [basename(p), readFileSync(p, 'utf8')])
        );

        files['Metadata'] = metadataFiles;
        files['Base64'] = base64Files;

        const binFileData: Uint8Array<ArrayBufferLike> = await this.createBinaryFileData(files);
        const parent: string = this.binOutPath.substring(0, this.binOutPath.lastIndexOf('/'));

        if (existsSync(parent)) {
            rmSync(parent, { recursive: true, force: true });
        }

        mkdirSync(parent);
        writeFileSync(this.binOutPath, binFileData);

        return binFileData;
    }

    public async createBinaryFileData(files: Record<'Metadata' | 'Base64', Record<string, string>>): Promise<Uint8Array> {
        async function pipe(data: Uint8Array, stream: GenericTransformStream): Promise<Uint8Array> {
            const response: Response = new Response(new Blob([data as BufferSource]).stream().pipeThrough(stream));
            return new Uint8Array(await response.arrayBuffer());
        }

        const body: Uint8Array = await pipe(
                new TextEncoder().encode(JSON.stringify(files)),
                new CompressionStream('deflate-raw')
        );
        const headers: Uint8Array = new Uint8Array([0x4a, 0x42, 0x4e, 0x31]);
        const bytes: Uint8Array = new Uint8Array(headers.length + body.length);

        bytes.set(headers, 0);
        bytes.set(body, headers.length);

        return bytes;
    }
}

Main.run();
