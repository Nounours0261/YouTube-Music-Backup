function download(filename, href) {
    const element = document.createElement('a');
    element.setAttribute('href', href);
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function encodeText(text) {
    return 'data:text/plain;charset=utf-8,' + encodeURIComponent(text);
}

function getTitle() {
    const playlistTitle = document.querySelector("yt-formatted-string.title.style-scope.ytmusic-responsive-header-renderer").innerText;
    const animatch = playlistTitle.match(/^(?<code>a\d{2}) - Anime - \d{4}$/);
    if (animatch !== null) {
        return `ytm-${animatch.groups.code}`;
    }
    const codematch = playlistTitle.match(/^(?<code>\d{3}x?) - .*$/);
    if (codematch !== null) {
        return `ytm-${codematch.groups.code}`;
    }
    return `ytm-${playlistTitle.replaceAll(" ", "_")}`;
}

function getSongInfo(song, index) {
    const strings = Array.from(song.querySelectorAll(".flex-columns yt-formatted-string")).map((e) => e.textContent);
    return {
        title: strings[0],
        artist: strings[1],
        album: strings[2],
        index,
    };
}

async function makeBackup() {
    const title = getTitle();

    const songs = Array.from(document.querySelectorAll("#secondary ytmusic-responsive-list-item-renderer.style-scope.ytmusic-playlist-shelf-renderer"));
    const values = songs.map(getSongInfo);
    download(`${title}.json`, encodeText(JSON.stringify(values, null, 2)));

    const thumbnail = document.querySelector("ytmusic-thumbnail-renderer.thumbnail.style-scope.ytmusic-responsive-header-renderer img");
    const url = new URL(thumbnail.src);
    const urlSplit = url.pathname.split(".");
    const response = await fetch(thumbnail.src);
    const blob = await response.blob();
    download(`${title}.${urlSplit[urlSplit.length - 1]}`, window.URL.createObjectURL(blob));
}

makeBackup().then(() => console.log("backup downloaded !"));