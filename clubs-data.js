/* ============================================================
   THE CLUBS THIS WEBSITE SERVES
   ------------------------------------------------------------
   One entry per club. Join buttons, club logos and the club
   cards on the membership page are all drawn from this list by
   clubs.js, so adding or changing a club is done here only.

   The clubs are separate organisations that share one website
   and one board. Each keeps its own dues, NHSA membership,
   landowner permissions, insurance and bank account. Nothing on
   the site should suggest they have merged.

   member: true   shown with a join button and logo
   member: false  a neighbouring club: listed for the trail map
                  only, no join button. Switch to true (and fill
                  in logo, joinUrl and dues) only once that club's
                  board has agreed to join the shared website.

   joinUrl   NHSA's membership voucher form with the club already
             picked. Ask NHSA or the club for it if it's missing.
   dues      { individual, family, nhsa } in dollars, or null if
             not confirmed (the card then says the form shows them)
   ============================================================ */
window.CLUBS = [
    {
        id: 'gbsr',
        abbr: 'GBSR',
        name: 'Great Bay Sno-Rollers',
        town: 'Newmarket',
        member: true,
        logo: '3-MEDIA/1-Photos/Logos/GreatBaySnoRoller-LOGO.png',
        logoWide: true,
        colour: '#FF4500',
        joinUrl: 'https://tinyurl.com/GreatBaySnoRollers',
        dues: { individual: 25, family: 30, nhsa: 10 },
        email: 'greatbaysnorollers@gmail.com'
    },
    {
        id: 'lst',
        abbr: 'LST',
        name: 'Lee Sno-Travelers',
        town: 'Lee',
        member: true,
        // Draft logo (Dec 2026), may still be revised: replace the file, keep the name.
        logo: '3-MEDIA/1-Photos/Logos/lst-logo-2026-draft-small.jpg',
        colour: '#2E7D32',
        // NHSA's general voucher form: the member picks Lee Sno-Travelers on it.
        // TODO: swap in LST's own link with the club preselected once LST or NHSA sends it.
        joinUrl: 'https://slednh.tfaforms.net/5075627',
        joinNote: 'On the NHSA form, choose Lee Sno-Travelers as your club.',
        dues: null,   // not confirmed yet (Joint Operations Plan, Q1)
        email: null
    },
    {
        id: 'nsr',
        abbr: 'NSR',
        name: 'Newfields Sno-Raiders',
        town: 'Newfields',
        member: false,
        colour: '#1565C0'
    }
];
