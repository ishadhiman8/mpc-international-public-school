const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
            results.push(file);
        }
    });
    return results;
}

const files = walk(path.join(__dirname, 'src'));
let totalModifications = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    content = content.replace(/<(h[1-6])([^>]*?)>/g, (match, tag, attributes) => {
        if (!attributes.includes('className=')) {
            totalModifications++;
            return `<${tag}${attributes} className="font-heading text-bsa-primary">`;
        }

        let modifiedAttrs = attributes.replace(/className=(['"])(.*?)\1/, (classMatch, quote, classes) => {
            let classList = classes.split(' ').filter(c => c.trim() !== '');
            let modified = false;

            if (!classList.includes('font-heading')) {
                classList.push('font-heading');
                modified = true;
            }

            const hasBaseTextColor = classList.some(c => {
                const colorPrefixes = ['text-white', 'text-black', 'text-transparent', 'text-current', 'text-bsa-', 'text-gray-', 'text-slate-', 'text-zinc-', 'text-neutral-', 'text-stone-', 'text-red-', 'text-orange-', 'text-amber-', 'text-yellow-', 'text-lime-', 'text-green-', 'text-emerald-', 'text-teal-', 'text-cyan-', 'text-sky-', 'text-blue-', 'text-indigo-', 'text-violet-', 'text-purple-', 'text-fuchsia-', 'text-pink-', 'text-rose-', '!text-'];
                return colorPrefixes.some(prefix => c.startsWith(prefix)) && !c.includes(':text-');
            });

            if (!hasBaseTextColor) {
                classList.push('text-bsa-primary');
                modified = true;
            }

            if (modified) {
                return `className=${quote}${classList.join(' ')}${quote}`;
            }
            return classMatch;
        });

        if (attributes !== modifiedAttrs) {
            totalModifications++;
            return `<${tag}${modifiedAttrs}>`;
        }
        
        return match;
    });

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Modified ${path.relative(__dirname, file)}`);
    }
});

console.log(`Total heading tags modified: ${totalModifications}`);
