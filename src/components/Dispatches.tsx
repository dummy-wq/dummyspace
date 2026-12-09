import fs from 'fs';
import path from 'path';


export default function Dispatches() {
    const folder = path.join(process.cwd(), 'dispatches');

    const allPieces = fs
        .readdirSync(folder)
        .filter((file) => file.endsWith('.md'))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((file) => fs.readFileSync(path.join(folder, file), 'utf-8'));


    return (
        <details>
            <summary className="bg-green-800 text-amber-100 text-xl p-4 font-extrabold mt-5 cursor-pointer list-none hover:underline">
            Dispatches
            </summary>

            <div className="grid grid-cols-4 gap-5 mt-5 items-start">
                {allPieces.map((text, i) => (
                <article key={i} className="bg-amber-200 hover:bg-amber-400 transition-colors p-2 md:col-span-2 col-span-4 ">
                    <details className="text-fuchsia-900">
                                <summary className={`text-xl cursor-pointer hover:underline list-none text-center ${[18, 23, 26, 28, 29, 30, 31, 32].includes(i + 1) ? 'text-red-800' : ''}`}>
                                    Dispatch {i + 1}
                                </summary>
                                <p className={`mt-3 whitespace-pre-wrap text-sm ${[18, 23, 26, 28, 29, 30, 31, 32].includes(i + 1) ? 'text-red-800' : ''}`}>
                                    {text}
                                </p>
                    </details>
                </article>
                ))}
            </div>
        </details>
        );
}
