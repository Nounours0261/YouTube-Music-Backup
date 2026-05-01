function download(filename, text) {
    var element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', filename);

    element.style.display = 'none';
    document.body.appendChild(element);

    element.click();

    document.body.removeChild(element);
}

function getTitle() {
    const playlistTitle = document.querySelector("yt-formatted-string.title.style-scope.ytmusic-responsive-header-renderer").innerText;
    const animatch = playlistTitle.match(/^Anime - (?<year>\d*)$/);
    if (animatch !== null) {
        return `ytm-a${animatch.groups.year}.json`;
    }
    const codematch = playlistTitle.match(/^(?<code>\d{3}x?).*$/);
    if (codematch !== null) {
        return `ytm-${codematch.groups.code}.json`;
    }
    return `ytm-${playlistTitle.replaceAll(" ", "_")}.json`;
}

download(getTitle(), JSON.stringify(Array.from(document.querySelector("#secondary").querySelectorAll("ytmusic-responsive-list-item-renderer.style-scope.ytmusic-playlist-shelf-renderer")).map((song, index) => {
    const strings = Array.from(song.querySelector(".flex-columns").querySelectorAll("yt-formatted-string")).map((e) => e.textContent);
    return {
        title: strings[0],
        artist: strings[1],
        album: strings[2],
        index,
    };
}), null, 2));