/* Draws the club join buttons from clubs-data.js. No need to edit this file.

   <div data-join-clubs></div>          one card per member club: logo, name, dues, join button
   <div data-join-clubs="buttons"></div> just a join button per club, with its logo
*/
(function () {
    var clubs = (window.CLUBS || []).filter(function (c) { return c.member; });

    function esc(s) {
        return String(s).replace(/[&<>"]/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
        });
    }

    function logo(c, cls) {
        if (!c.logo) return '';
        return '<img src="' + esc(c.logo) + '" alt="' + esc(c.name) + ' logo" class="' + cls +
               (c.logoWide ? ' is-wide' : '') + '" loading="lazy">';
    }

    function duesLine(c) {
        if (c.dues) {
            return '$' + c.dues.individual + ' individual &middot; $' + c.dues.family + ' family';
        }
        return 'Dues are shown on the NHSA form';
    }

    function card(c) {
        return '<div class="club-card" data-club="' + esc(c.abbr) + '" style="--club-colour:' + esc(c.colour) + '">' +
            logo(c, 'club-card-logo') +
            '<h3 class="club-card-name">' + esc(c.name) + '</h3>' +
            '<p class="club-card-town">' + esc(c.town) + ', NH</p>' +
            '<p class="club-card-dues">' + duesLine(c) + '</p>' +
            '<a href="' + esc(c.joinUrl) + '" target="_blank" rel="noopener" class="join-button club-card-join">Join ' + esc(c.abbr) + '</a>' +
            (c.joinNote ? '<p class="club-card-note">' + esc(c.joinNote) + '</p>' : '') +
            '</div>';
    }

    function button(c) {
        return '<a href="' + esc(c.joinUrl) + '" target="_blank" rel="noopener" class="club-join-btn" data-club="' + esc(c.abbr) + '">' +
            logo(c, 'club-join-logo') + '<span>Join ' + esc(c.name) + '</span></a>';
    }

    document.querySelectorAll('[data-join-clubs]').forEach(function (box) {
        var mode = box.getAttribute('data-join-clubs');
        box.innerHTML = clubs.map(mode === 'buttons' ? button : card).join('');
        box.classList.add(mode === 'buttons' ? 'club-join-buttons' : 'club-cards');
    });
})();
