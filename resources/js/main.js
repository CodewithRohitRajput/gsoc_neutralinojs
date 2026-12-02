Neutralino.init()


async function main(){

    const ram = await Neutralino.computer.getMemoryInfo();
    const os = await Neutralino.os.getEnv('COMPUTERNAME');
    const displays = await Neutralino.computer.getDisplays();

    const used = ((ram.physical.total - ram.physical.available) / 1073741824).toFixed(2);
    const total = (ram.physical.total / 1073741824).toFixed(2);
    const pct = ((used / total) * 100).toFixed(0);

    document.getElementById('ram-value').textContent = `${used} / ${total} GB`;
    document.getElementById('ram-bar').style.width = `${pct}%`;
    document.getElementById('os-value').textContent = os;
    document.getElementById('display-value').textContent = displays.length;
    
}

function openDocs(){
Neutralino.os.open(`https://neutralino.js.org/docs`)
}

function openTutorial(){
    Neutralino.os.open(`https://www.youtube.com/@neutralinojs`)
}


main();