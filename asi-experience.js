/*!
 * ASI experience layer (Automation Services, Inc.), by Origin.
 * One file, loaded site-wide from the Webflow footer via jsDelivr pinned to a commit + SRI.
 * Every module is dormant until the Designer markup carries its data-asi-* hook, so deleting
 * this script returns the site to its designed, static state.
 *
 * CHANGELOG (newest first)
 * v1.16.1 2026-12-16  KPI dashboards review fixes (asi-kpi.js 1.0.1): pane layouts for the 4:3 shapes at 992-1279 and
 *                     480-767, no cut-off labels, every hourly dump value shown, steady live reading, stronger grey text.
 * v1.16.0 2026-12-16  Live KPI dashboards: new kpiDashboards module. A [data-asi-kpi="<view>"] mount holds a still of the
 *                     finished view; on pages that have one, asi-kpi.js is fetched from this file's own commit and draws
 *                     the live view in its place (needles swing up, trends draw to "now", bars rise, then the tons per
 *                     hour reading drifts). A mount inside a selector pane replays each time its pane is shown. No
 *                     mount, no request; a failed load leaves the still. [data-asi-caption] lines swap with the KPI
 *                     tabs (kpi-cap-off on all but the shown pane's line).
 * v1.15.1 2026-12-15  QA round 2. Carousel arrows step by the first VISIBLE card (Home's "What we do" row starts with hidden
 *                     cards, so Safari moved a few pixels per tap). The open phone menu scrolls when it is taller than the
 *                     screen. Home hero labels stay on their piles on 1920+ screens (zoom) and hide on short landscape.
 * v1.15.0 2026-12-15  Full-site QA fixes. Endless rows re-lay their columns when a tablet rotates past 992 (they stacked in
 *                     three rows). E-House sequence: cards narrow on small laptops so they clear the unit, and phones held
 *                     sideways get the card beside the unit instead of under it. Partners card: the green hover keeps the
 *                     photo and title readable on the darker card. Apply pop-up: the close button stays in reach, the
 *                     upload button opens the picker, long file names and errors fit. Form labels focus their fields. KPI
 *                     hero chips shrink or hide on short screens. Short landscape heroes clear the nav. Bigger touch areas
 *                     (no visual change). "walk around the yard"; role names in lower case mid-sentence.
 * v1.14.0 2026-11-19  FAQ icons (Ben: "just the + and - rotate and not the whole square"): the +/- image (square baked in) is
 *                     redrawn inline; the grey square stays put and only the bars turn, the upright bar folding away into the -.
 * v1.13.0 2026-11-19  Partners cards (Ben): the green look is now a state, not the third card. Every card rests grey;
 *                     the hovered or focused card turns green, and on phone/tablet the card snapped into view does.
 *                     Arrows are hidden in the Designer, so the row no longer loops.
 * v1.12.0 2026-11-19  E-House hero (Ben): the full 74 s E-House film plays from Vimeo (background mode, muted,
 *                     looped) behind the hero card. Slots can now name a Vimeo id; the still stays underneath and the
 *                     film fades in once its opening fade from black has finished. Reduced motion / saveData keep the still.
 * v1.11.0 2026-11-18  E-House hero (Ben): the photographer's crane loop (an E-House lifted onto the truck) plays
 *                     muted behind the hero card; the still under it is the loop's first frame.
 * v1.10.0 2026-11-11  Careers (Ben's QA): the Contact careers cards load their ?role= again (v1.8.0's same-page glide
 *                     swallowed the query), arriving on a #hash lands the target below the desktop nav, and the
 *                     application intro names the chosen role ("You're applying for Engineering.").
 *                     New careersModal (Ben: "the job cards should open an apply form modal"): Contact's
 *                     application section becomes a modal the careers cards open, role filled in; Home's cards
 *                     arrive on /contact?role=x#apply and it opens on load.
 * v1.9.0  2026-11-11  FAQs open and close smoothly (Ben: "make all the motion for opening FAQs smooth and eased"): the answer's
 *                     height, padding and text ease together over 0.52 s, the item that closes moves at the same time,
 *                     and the +/- icon turns half a turn, swapping at the midpoint.
 * v1.8.0  2026-11-11  E-House sequence settles (Ben: "if you scroll and stop in-between states it will ease you into the
 *                     next state depending on the direction you are scrolling"): rest points are the start, the middle
 *                     of each card's frame range (the end, for the last card); when scrolling stops between them the page glides to
 *                     the next one in the direction of travel. Any wheel, touch or key cancels the glide.
 *                     Same-page # links glide to their target and stop below the nav (Webflow's own jump ignored the
 *                     nav, so Contact's "See open roles" landed with the heading under it).
 * v1.7.3  2026-11-11  Photo chips: a chip that would run off the photo's side moves to the other side of its point (the
 *                     phone crop of the Aggregate stacker is narrow); pins hidden at the current width are ignored.
 * v1.7.2  2026-11-11  Phone menu eases open and shut (height and padding over 0.5 s, links fading in one after another)
 *                     and so do its Services/About groups (Ben: "make the menu opening a smooth eased animation").
 *                     The Menu link no longer jumps the page to the top.
 * v1.7.1  2026-11-11  E-House sequence on phones: the camera follows the container (each frame's box measured on load,
 *                     centre smoothed over 11 frames) and the scene is larger, one steady scale with the widest moment
 *                     at 88% of the screen (Ben: "keep the E-House in the centre on mobile and make it a bit bigger").
 * v1.7.0  2026-11-11  E-House sequence on phones and tablets (Ben: "mobile needs the scrolling animation with the cards
 *                     fixed at the bottom and changing"): below 992 px the scene pins and scrubs too, drawn full width
 *                     between the nav and the cards; the cards are held 16 px from the bottom of the screen and cross-fade
 *                     as their frame ranges pass. The stage is 100svh and only re-measured when the width changes.
 * v1.6.0  2026-11-11  Nav v2 (Ben, N1/N4): new navPanels module. Past 120 px of scroll the desktop bar eases down to
 *                     max(420px, 30vw) with the logo clipped to the ASI mark (0.8 s ease-in-out; widens again under
 *                     60 px). Services and About open inside the bar: it widens back to full, grows to the panel and
 *                     the panel fades in; hover (140 ms delay), tap (first tap opens) and keyboard (Enter/Space/Arrow,
 *                     Esc). Service rows swap a preview picture. Phones: Services and About are expanding groups in
 *                     the Menu panel. Hide-on-scroll now runs on phones only (its inline transition was cancelling
 *                     the narrowing).
 * v1.5.1  2026-11-11  Photo chips: a chip that would sit on another pin's dot or another chip moves to the other side of
 *                     its own point (the Head Drive chip did, at tablet widths, once pushed clear of the heading).
 * v1.5.0  2026-11-11  Aggregate "Automation control you can see" is now the stacker photo (Ben, A1-A4): new photoChips
 *                     module. Chips are pinned to points in the picture ([data-asi-at]="x,y" as fractions of the photo)
 *                     and stay on them through the cover crop at every width and through a slow push-in as the section
 *                     scrolls by (desktop only; phones and reduced motion get the still with fixed chips). Readings drift.
 * v1.4.1  2026-11-11  E-House sequence: the renders clip the container's shadow at the frame's left/right edges, which
 *                     showed as a hard line. Each frame's side edges now fade into its own background, and any space
 *                     beside the frame is filled with that background instead of the page colour.
 * v1.4.0  2026-11-11  UX review Phase 1 + careers path: new forms module. The apply form's Role dropdown gets its real
 *                     options (Engineering, Programming, Field startups, Not sure yet) while the Designer still holds
 *                     the placeholder, and ?role= in the URL preselects one (Home job cards link to
 *                     /contact?role=...#apply). FAQ items whose answer is still a [COPY PENDING] placeholder are
 *                     hidden. The "Example text" placeholders are removed from every field (screen readers read them).
 * v1.3.1  2026-11-10  R-28 final: checklist rows only dim while the sequence is pinned (phones show them plain).
 * v1.3.0  2026-11-10  Review round, Phase 4: pinned scroll-scrubbed frame sequence (R-28, data-asi-sequence; test page only
 *                     until approved). Carousel loops skip hidden cards (R-07 hid the four old Home machine cards).
 * v1.2.0  2026-11-10  Review round, Phase 3 (live scenes, Aggregate). The hero rocks are the live visualizer scene, opened
 *                     on the still's frame, turning with page scroll and drag; the Basalt Rock chips ride their rocks
 *                     (R-20/21). A glass card follows the plant's selected item with its render and a drifting reading
 *                     (R-23). The Site Monitoring card follows the live plant and its arrows step it (R-27). Embeds
 *                     talk to the page over postMessage, origin-checked both ways.
 * v1.1.1  2026-11-10  Every carousel with visible arrows loops endlessly (Ben's answer to Q6), not just the two marked ones.
 * v1.1.0  2026-11-10  Review round, Phase 2 (motion on existing markup). New modules: nav hides on scroll down and
 *                     returns on scroll up (R-02); Services cards grow, sharpen and settle as you scroll (R-14,
 *                     data-asi-stack); Services statement pins and reads through word by word (R-16,
 *                     data-asi-readthrough); Aggregate help line traces green with scroll (R-24, data-asi-progress);
 *                     endless carousels (R-30, data-asi-loop); lists fall into place once (R-31/32/35,
 *                     data-asi-cascade); KPI hero chips orbit the ASI mark (R-34, data-asi-orbit); Partners diagram
 *                     dashes flow toward ASI and its readings drift (R-41, data-asi-diagram). Home selector panes
 *                     replay their chart when shown (R-09). Pinned and scrubbed modules run at 992 px and up; every
 *                     module skips under prefers-reduced-motion.
 * v1.0.8  2026-11-10  Card photo zoom no longer scales the arrow and call squares inside cards.
 * v1.0.7  2026-11-10  Review round, Phase 1: arrow buttons no longer nudge; on hover the square turns Go Green with a
 *                     dark arrow. Careers cards brighten their photo on hover (pointer devices only). Nav blur gets
 *                     the -webkit- prefix for Safari.
 * v1.0.6  2026-11-10  Reveals: cards inside a horizontal scroll row (phone/tablet carousels) reveal together when the
 *                     row enters view, instead of staying hidden until swiped. Carousel snap respects the track's
 *                     padding, so the first card sits on the page gutter.
 * v1.0.5  2026-11-09  Plant layouts on Services and Aggregate are the live plant visualizer (hover the pins). The
 *                     Aggregate rocks loop matches its new still. Machine cards stay as still renders.
 * v1.0.4  2026-11-09  Steppers carry their designed active look into every row (title weight, description shown).
 * v1.0.3  2026-11-09  Reveal animations clean up after themselves, so rows designed to look dimmed stay dimmed.
 * v1.0.2  2026-11-09  Carousel arrows only get a drawn chevron when they have no icon of their own. Selector rows keep their designed dimmed look as the selection moves; tab panes hidden
 *                     in the Designer now show when their tab is chosen.
 * v1.0.1  2026-11-09  Bars read their height from data-asi-value; loops limited to slots whose footage
 *                     matches the designed still (hero drone, cloud hero with the darker Figma grade).
 * v1.0.0  2026-11-09  First release for staging: nav menus, reveals, FAQ, carousels, selectors,
 *                     charts, counters, plant-diagram hotspots, video loops, tracked hero chips.
 */
(function () {
  'use strict';
  if (window.__asiExperience) return;
  window.__asiExperience = '1.16.1';

  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TOUCH = 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0;
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  /* v1.6.0: the nav's narrowing; ease-in-out so it neither snaps away nor lands hard (Ben: "smoother") */
  var NAV_MOVE = '.8s cubic-bezier(.65,.05,.25,1)';
  var GREEN = '#8ae14d';
  var ARROW_HOVER = 'https://cdn.prod.website-files.com/6ae0b8e3255cc1be07d5b192/6af290e36fcffdb374e4df3d_btn-arrow-green.svg';

  /* Videos ride the same commit as this file (see selfBase). Slot name -> file. */
  var VIDEO = {
    'hero-drone': 'video/hero-drone.mp4',
    'agg-rocks': 'video/agg-rocks-3x2.mp4',
    'stacker': 'video/stacker-sway.mp4',
    'silo': 'video/silo-sway.mp4',
    'crusher': 'video/crusher.mp4',
    'container': 'video/container-push.mp4',
    'hmi-running': 'video/hmi-running.mp4',
    'hmi-autostart': 'video/hmi-autostart.mp4',
    'hmi-alarm': 'video/hmi-alarm.mp4',
    'conveyor-bitmap': 'video/conveyor-bitmap.mp4',
    'eh-crane': 'video/eh-crane-onto-truck.mp4'
  };
  /* Page slot names -> library loops. Unmapped slots keep their still image. */
  var SLOT = {
    'hero-drone': { v: 'hero-drone' },
    'cloud-hero': { v: 'conveyor-bitmap', filter: 'brightness(.3) contrast(1.15)' },
    'agg-rocks': { v: 'agg-rocks' },
    'eh-hero': { vimeo: '1248367361', ar: 4096 / 2160, showAt: 1.8 }   /* v1.12.0: was { v: 'eh-crane' } */
    /* Machine cards (machine-1..4) are still renders by design. Not mapped yet (still images stay): the
       same visualizer camera as their Figma stills; eh-container-1, kpi-dashboard, cloud-phone,
       plant-diagram and who-1..3 have no matching loop yet. Add a line here when one is rendered. */
  };

  function selfBase() {
    var s = document.currentScript;
    if (!s) { var all = document.getElementsByTagName('script'); for (var i = 0; i < all.length; i++) { if (/asi-experience(\.min)?\.js/.test(all[i].src)) s = all[i]; } }
    return s && s.src ? s.src.replace(/[^\/]*$/, '') : '';
  }
  var BASE = selfBase();

  /* ---------- one injected stylesheet ---------- */
  var css = [
    'html{scroll-behavior:smooth}',
    '[id]{scroll-margin-top:96px}',
    '.nav-dd-menu.asi-open{display:flex}',
    '.nav-mobile.asi-open{display:flex}',
    '.nav-dd-menu{opacity:0;transform:translateY(-6px);transition:opacity .2s ' + EASE + ',transform .2s ' + EASE + '}',
    '.nav-dd-menu.asi-show{opacity:1;transform:none}',
    /* v1.6.0: nav v2. The structure is styled in Webflow; these are the states the script sets (a Webflow combo
       that no element carries at publish time may not be published, so the states live here). */
    '.nav[data-asi-nav].is-narrow{max-width:max(420px,calc(30vw / var(--asi-zoom, 1)))}',
    '.nav[data-asi-nav].is-open{background-color:rgba(23,29,34,.92)}',
    '.nav-logo-link.is-narrow{width:68px}',
    '.nav-caret.is-active,.nav-caret.is-open{transform:translateY(1px) rotate(225deg)}',
    '.nav-panel.is-open{display:grid}',
    '.nav-panel.is-shown{opacity:1;transform:none}',
    '.nav-item.is-hover{background-color:rgba(244,243,242,.08)}',
    '.nav-item:focus-visible,.nav-trigger:focus-visible{outline:2px solid ' + GREEN + ';outline-offset:-2px}',
    '.nav-preview-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s ' + EASE + '}',
    '.nav-preview-img.is-on{opacity:1}',
    '.nav-mgroup-list.is-open{display:flex}',
    '@media (prefers-reduced-motion: reduce){.nav,.nav-logo-link,.nav-panels,.nav-panel,.nav-preview-img{transition:none!important}}',
    /* v1.0.7 (R-01): arrow buttons. The square does not move; on hover it turns Go Green with a dark arrow.
       The hover art is the site's own btn-arrow-green.svg, painted behind the icon; object-position slides
       the icon's own art out of its box so the green one shows. Call buttons are not arrow icons and keep
       their brighten. Touch screens never get a stuck hover. */
    '.btn .btn-icon{transition:filter .25s}',
    '.btn img.btn-icon[src*="arrow"],.ptn-submit-row img.btn-icon{background:url(' + ARROW_HOVER + ') center/100% 100% no-repeat}',
    '@media (hover:hover){.btn:hover img.btn-icon[src*="arrow"],.ptn-submit-row:hover img.btn-icon{object-position:0 -999px}}',
    '.btn-call:hover .btn-icon{filter:brightness(1.12)}',
    /* v1.0.7 (R-10): careers cards rest dimmed; hover brings the photo to full strength (the "Field startups"
       look in Figma). Hover-capable pointers only, so touch keeps the resting state. */
    '.home-career-media-dim{transition:opacity .45s ' + EASE + '}',
    '@media (hover:hover){.home-career-card:hover .home-career-media-dim{opacity:1}}',
    /* v1.0.7 (R-03): Safari needs the prefixed blur; Webflow only writes the standard property. */
    '.nav{-webkit-backdrop-filter:blur(7.5px)}',
    /* v1.0.8: the card photo zoom skips button icons, so arrow and call squares never move (R-01). */
    '.card img:not(.btn-icon),[class*="-card"] img:not(.btn-icon){transition:transform .6s ' + EASE + '}',
    '.card:hover img:not(.btn-icon),[class*="-card"]:hover img:not(.btn-icon){transform:scale(1.03)}',
    '.carousel-arrow{transition:background-color .2s}',
    '.carousel-arrow:hover{background-color:' + GREEN + '}',
    '.carousel-arrow:empty::before{content:"";display:block;width:9px;height:9px;margin:auto;border-top:1.5px solid #171d22;border-left:1.5px solid #171d22;transform:rotate(-45deg) translate(1px,1px)}',
    '[data-asi-next]:empty::before{transform:rotate(135deg) translate(1px,1px)}',
    'html.asi-js .asi-rv{opacity:0;transform:translateY(16px);transition:opacity .6s ' + EASE + ',transform .6s ' + EASE + '}',
    'html.asi-js .asi-rv.asi-in{opacity:1;transform:none}',
    '.asi-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}',
    '.asi-wi{display:inline-block;transform:translateY(105%);transition:transform .8s ' + EASE + '}',
    '.asi-split-in .asi-wi{transform:none}',
    '@keyframes asiPulse{0%{box-shadow:0 0 0 0 rgba(138,225,77,.7)}100%{box-shadow:0 0 0 10px rgba(138,225,77,0)}}',
    '.eyebrow-dot.asi-pulse{animation:asiPulse .9s ease-out 1}',
    '[data-asi-carousel]{overflow-x:auto!important;flex-wrap:nowrap!important;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;cursor:grab}',
    '[data-asi-carousel]::-webkit-scrollbar{display:none}',
    '[data-asi-carousel]>*{scroll-snap-align:start;flex-shrink:0}',
    '[data-asi-carousel].asi-drag{cursor:grabbing;scroll-snap-type:none}',
    /* v1.13.0: Partners cards rest grey; the hovered, focused or snapped (.is-on) card takes the green look. */
    '.ptn-pcard{transition:background-color .45s ' + EASE + '}',
    '.ptn-pcard .ptn-pcard-img{transition:opacity .45s ' + EASE + '}',
    '.ptn-pcard .ptn-pcard-tint{transition:background-color .45s ' + EASE + '}',
    '.ptn-pcard h3,.ptn-pcard .ptn-pcard-desc{transition:color .45s ' + EASE + '}',
    /* v1.15.0: the card now rests dark with white text, so the green state sets its own blend and text colours. */
    '.ptn-pcard.is-on .ptn-pcard-img,.ptn-pcard:focus-within .ptn-pcard-img{opacity:1}',
    '.ptn-pcard.is-on .ptn-pcard-tint,.ptn-pcard:focus-within .ptn-pcard-tint{background-color:#cbe0b8;mix-blend-mode:hard-light}',
    '.ptn-pcard.is-on h3,.ptn-pcard.is-on .ptn-pcard-desc,.ptn-pcard:focus-within h3,.ptn-pcard:focus-within .ptn-pcard-desc{color:#171d22!important}',
    '@media (hover:hover){.ptn-pcard:hover .ptn-pcard-img{opacity:1}.ptn-pcard:hover .ptn-pcard-tint{background-color:#cbe0b8;mix-blend-mode:hard-light}.ptn-pcard:hover h3,.ptn-pcard:hover .ptn-pcard-desc{color:#171d22!important}}',
    /* v1.15.0 QA */
    '.ptn-join .btn{background-color:#e3e4e1}',
    '@media (hover:none){.btn{position:relative}.btn::after{content:"";position:absolute;left:0;right:0;top:-6px;bottom:-6px}.carousel-arrow{position:relative}.carousel-arrow::after{content:"";position:absolute;left:-3px;right:-3px;top:-6px;bottom:-6px}}',
    '@media (max-width:1100px){.t-h2,.cta-band-title{text-wrap:balance}}',
    '@media (max-width:991px) and (max-height:440px) and (orientation:landscape){.eh-hero,.ptn-hero,.agg-hero{min-height:480px!important}.ptn-lockup{display:none}}',
    '@media (max-width:991px) and (max-height:600px){.home-hero-chips{display:none}}',
    '@media (max-width:991px){.nav-mobile.asi-open{max-height:calc(100svh - 93px);overflow-y:auto!important;overscroll-behavior:contain}}',
    '@media (max-width:340px){.agg-plant-title{font-size:11.4vw!important}.svc-control-title{font-size:12.6vw!important}}',
    '@media (max-height:500px){.kpi-chips{display:none}}',
    '@media (max-width:991px) and (max-height:500px) and (orientation:landscape){.asi-seq-stage [data-asi-seq-card] .t-subhead-2{font-size:min(22px,5.6vh)}}',
    '@media (min-width:768px) and (min-height:501px) and (max-height:720px),(min-width:1920px) and (max-height:960px){.kpi-chips{scale:.72;transform-origin:50% 100%}}',
    '.ct-upload{height:auto;min-height:32px;overflow:visible}',
    '.ct-upload .w-file-upload-success,.ct-upload .w-file-upload-file{max-width:100%}',
    '.ct-upload .w-file-upload-file-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.ct-input:focus,.ct-select:focus,.ptn-input:focus{border-color:#171d22}',
    '.ptn-input{font-family:"FK Grotesk Neue",sans-serif}',
    '[data-asi-selector] [data-asi-item],[data-asi-accordion] [data-asi-item]{cursor:pointer;transition:opacity .35s,background-color .35s,color .35s}',
    '.asi-pane-off{position:absolute!important;left:0;top:0;width:100%;height:100%;opacity:0;pointer-events:none}',
    '[data-asi-pane]{transition:opacity .5s ' + EASE + '}',
    '[data-asi-bar]{transition:height .9s ' + EASE + '}',
    '[data-asi-hotspot]{cursor:pointer}',
    '@keyframes asiRing{0%{transform:scale(1);opacity:.8}100%{transform:scale(2.8);opacity:0}}',
    '.asi-ring{position:absolute;inset:0;border-radius:50%;border:1.5px solid ' + GREEN + ';animation:asiRing 2.2s ease-out infinite;pointer-events:none}',
    '[data-asi-tag]{transition:left .45s ' + EASE + ',top .45s ' + EASE + ',opacity .3s}',
    '.asi-video{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .6s}',
    '.asi-video.asi-on{opacity:1}',
    '.asi-faq-ic{display:block;flex-shrink:0;background:#E3E4E1}',
    '.asi-faq-ic svg{display:block;width:100%;height:100%;transition:transform .5s ' + EASE + '}',
    '.asi-faq-ic .asi-v{transform-box:fill-box;transform-origin:center;transition:transform .5s ' + EASE + '}',
    '.asi-open .asi-faq-ic svg{transform:rotate(180deg)}',
    '.asi-open .asi-faq-ic .asi-v{transform:scaleY(0)}',
    '@media (prefers-reduced-motion:reduce){.asi-faq-ic svg,.asi-faq-ic .asi-v{transition:none}}',
    '.asi-vimeo{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .8s}',
    '.asi-vimeo.asi-on{opacity:1}',
    '.asi-vimeo iframe{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:0;pointer-events:none}',
    '[data-asi-chips]>*{will-change:transform}',
    /* v1.10.0 careers apply modal */
    'html.asi-modal-lock{overflow:hidden}',
    '.asi-modal{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(23,29,34,0);-webkit-backdrop-filter:blur(0);backdrop-filter:blur(0);transition:background-color .42s ' + EASE + ',backdrop-filter .42s ' + EASE + ',-webkit-backdrop-filter .42s ' + EASE + '}',
    '.asi-modal[hidden]{display:none}',
    '.asi-modal.is-open{background:rgba(23,29,34,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}',
    '.asi-modal-dialog{position:relative;width:min(1100px,100%);max-height:calc(100svh - 32px);overflow:auto;overscroll-behavior:contain;border-radius:16px;padding:56px 8px 24px;opacity:0;transform:translateY(24px) scale(.98);transition:opacity .4s ' + EASE + ',transform .5s ' + EASE + ';box-shadow:0 24px 80px rgba(0,0,0,.28)}',
    '.asi-modal.is-open .asi-modal-dialog{opacity:1;transform:none}',
    '.asi-modal-x{position:sticky;top:-44px;z-index:3;margin:-44px 4px 4px auto;width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:0;border-radius:8px;background:#e3e4e1;color:#171d22;cursor:pointer;transition:background-color .2s}',
    '.asi-modal-x:hover{background:#d5d6d3}',
    '@media (max-width:767px){.asi-modal{padding:0;align-items:flex-end}.asi-modal-dialog{max-height:calc(100svh - 24px);border-radius:16px 16px 0 0;padding-top:52px;transform:translateY(40px)}.asi-modal-x{top:-40px}}',
    '.asi-live{position:absolute;left:0;top:0;width:100%;height:100%;border:0;opacity:0;transition:opacity .8s;background:transparent}',
    '.asi-live.asi-on{opacity:1}',
    '.asi-live-on [data-asi-hotspot],.asi-live-on [data-asi-tag]{display:none!important}',
    /* v1.1.0 */
    '[data-asi-cascade].asi-cas-wait>*{opacity:0;transform:translateY(-18px) scale(.94);filter:blur(10px)}',
    '[data-asi-cascade]>*{transition:opacity .7s ' + EASE + ',transform .8s ' + EASE + ',filter .8s ' + EASE + '}',
    '.asi-progress-fill{position:absolute;background:' + GREEN + ';pointer-events:none}',
    '[data-asi-progress] [class*="-marker"]{transition:background-color .25s}',
    '@keyframes asiFlow{to{stroke-dashoffset:-14}}',
    '.asi-flow{stroke-dasharray:7 7;animation:asiFlow 1.1s linear infinite}',
    '.asi-rt{transition:opacity .15s linear}',
    /* v1.3.0 */
    '.asi-seq-on [data-asi-seq-tick]{opacity:.35;transition:opacity .3s}', '.asi-seq-on [data-asi-seq-tick].asi-ticked{opacity:1}',
    '@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}html.asi-js .asi-rv{opacity:1;transform:none;transition:none}.asi-wi{transform:none;transition:none}.asi-ring{animation:none}}'
  ];
  var st = document.createElement('style');
  st.id = 'asi-experience-css';
  st.appendChild(document.createTextNode(css.join('\n')));
  (document.head || document.documentElement).appendChild(st);
  if (!RM) document.documentElement.className += ' asi-js';

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function onReady(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  function safe(name, fn) { return function () { try { fn(); } catch (e) { if (window.console) console.warn('[asi] ' + name, e); } }; }
  function inView(el, cb, opts) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { cb(e.isIntersecting, e, io); }); }, opts || { threshold: 0.15 });
    io.observe(el);
    return io;
  }
  function closestSection(el) { while (el && el !== document.body) { if (el.tagName === 'SECTION' || el.parentNode === document.body) return el; el = el.parentNode; } return document.body; }
  /* The active combo class is whatever class the initially active item has and its siblings do not. */
  function activeClassOf(items) {
    var marked = null, i, j;
    for (i = 0; i < items.length; i++) { if (/is-active|is-open|-active\b|-open\b/.test(items[i].className)) { marked = items[i]; break; } }
    if (!marked) return { idx: 0, cls: null };
    var cls = null, list = marked.className.split(/\s+/);
    for (i = 0; i < list.length; i++) {
      var c = list[i], unique = true;
      for (j = 0; j < items.length; j++) { if (items[j] !== marked && (' ' + items[j].className + ' ').indexOf(' ' + c + ' ') > -1) unique = false; }
      if (unique && c) cls = c;
    }
    return { idx: items.indexOf(marked), cls: cls };
  }

  /* v1.1.0: modules start from the last line of this file, so every variable below is set even when the
     script runs after the page has already loaded. */
  function boot() {
    [forms, careersModal, photoChips, navMenus, navPanels, navAutoHide, reveals, splitHeads, eyebrowPulse, faqs, loops, carousels, selectors, accordions, charts, counters, hotspots, videos, liveViews, liveChips, followers,
      cascades, stacks, readthroughs, progressLines, orbits, diagrams, sequences, anchors, partnerCards, kpiDashboards]
      .forEach(function (fn) { safe(fn.name, fn)(); });
  }

  /* ---------- 0b. photo with chips pinned to points in the picture (v1.5.0, Aggregate stacker) ----------
     [data-asi-photo="0.08"] wraps an <img> (object-fit: cover, centred) and a [data-asi-chips="photo"] layer of pins.
     Each pin carries data-asi-at="x,y" (fractions of the photo) and data-asi-side="tr|tl|br|bl": the corner of the
     point its chip sits at. The value on data-asi-photo is the push-in at the end of the scroll (8% by default). */
  function photoChips() {
    $$('[data-asi-photo]').forEach(function (wrap) {
      var img = $('img', wrap), layer = $('[data-asi-chips="photo"]', wrap); if (!img || !layer) return;
      var maxZ = parseFloat(wrap.getAttribute('data-asi-photo')); if (!(maxZ >= 0)) maxZ = 0.08;
      var pins = $$('[data-asi-at]', layer).map(function (el) {
        var a = el.getAttribute('data-asi-at').split(','), side = el.getAttribute('data-asi-side') || 'tr';
        var chip = el.lastElementChild, lead = null;
        if (chip) {
          chip.style.position = 'absolute';
          chip.style.left = chip.style.right = chip.style.top = chip.style.bottom = 'auto';
          chip.style[side.charAt(1) === 'l' ? 'right' : 'left'] = '14px';
          chip.style[side.charAt(0) === 'b' ? 'top' : 'bottom'] = '10px';
          if (!RM) driftNumber(chip, 0.03, 0.012, 1500);
          /* a thin leader back to the dot, shown only when the chip has had to move clear of the heading */
          lead = document.createElement('span'); lead.setAttribute('aria-hidden', 'true');
          lead.style.cssText = 'position:absolute;top:0;width:14px;display:none;pointer-events:none;border:0 solid rgba(255,255,255,.8);border-bottom-width:1px;' +
            (side.charAt(1) === 'l' ? 'right:0;border-right-width:1px' : 'left:0;border-left-width:1px');
          el.insertBefore(lead, chip);
        }
        return { el: el, x: +a[0], y: +a[1], side: side, chip: chip, lead: lead };
      });
      /* headings laid over the photo (desktop) that chips must not cover */
      var heads = $$('h1, h2', closestSection(wrap)).filter(function (h) { return !wrap.contains(h); });
      function clear(p) {
        if (!p.chip || p.el.offsetParent === null) return;
        var wr = wrap.getBoundingClientRect(), zr = wr.width / (wrap.clientWidth || 1) || 1;
        function put(left) {
          var bottom = p.side.charAt(0) === 'b', dy = 0;
          p.chip.style.left = left ? 'auto' : '14px'; p.chip.style.right = left ? '14px' : 'auto';
          p.chip.style.top = bottom ? '10px' : 'auto'; p.chip.style.bottom = bottom ? 'auto' : '10px';
          p.lead.style.left = left ? 'auto' : '0'; p.lead.style.right = left ? '0' : 'auto';
          p.lead.style.borderLeftWidth = left ? '0' : '1px'; p.lead.style.borderRightWidth = left ? '1px' : '0';
          var cr = p.chip.getBoundingClientRect();
          heads.forEach(function (h) {
            var hr = h.getBoundingClientRect();
            if (!hr.width || hr.bottom <= wr.top || hr.top >= wr.bottom) return;
            if (cr.left < hr.right && hr.left < cr.right && cr.top < hr.bottom + 8 * zr && hr.top < cr.bottom) dy = Math.max(dy, (hr.bottom - cr.top) / zr + 8);
          });
          if (dy > 0) {
            /* move the chip below the heading: it now hangs under the dot on a thin leader */
            var top = (cr.top - wr.top) / zr - parseFloat(p.el.style.top) + dy;
            p.chip.style.bottom = 'auto'; p.chip.style.top = top.toFixed(1) + 'px';
            p.lead.style.display = 'block'; p.lead.style.height = Math.max(0, top + p.chip.offsetHeight / 2).toFixed(1) + 'px';
          } else p.lead.style.display = 'none';
          /* true when the chip sits on or right against another pin's dot, covers another chip, or runs off the
             photo's side (v1.7.3: on a narrow phone crop the pile and stream points sit near the right edge) */
          var c = p.chip.getBoundingClientRect(), pad = 12 * zr;
          if (c.left < wr.left + 8 * zr || c.right > wr.right - 8 * zr) return true;
          return pins.some(function (o) {
            if (o === p || o.el.offsetParent === null) return false;   /* pins hidden at this width don't count */
            var d = o.el.getBoundingClientRect();
            if (d.left > c.left - pad && d.left < c.right + pad && d.top > c.top - pad && d.top < c.bottom + pad) return true;
            if (!o.chip) return false;
            var e = o.chip.getBoundingClientRect();
            return c.left < e.right && e.left < c.right && c.top < e.bottom && e.top < c.bottom;
          });
        }
        var left = p.side.charAt(1) === 'l';
        if (put(left)) { if (put(!left)) put(left); }
      }
      if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
      wrap.style.overflow = 'hidden';
      img.style.transformOrigin = '50% 50%';
      var lastK = -1, lastW = -1;
      function place(k) {
        var W = wrap.clientWidth, H = wrap.clientHeight, iw = img.naturalWidth, ih = img.naturalHeight;
        if (!iw || !ih || !W || !H) return;
        var s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s, ox = (W - dw) / 2, oy = (H - dh) / 2, z = 1 + maxZ * k;
        img.style.transform = k > 0 ? 'scale(' + z.toFixed(4) + ')' : '';
        pins.forEach(function (p) {
          var x = W / 2 + (ox + p.x * dw - W / 2) * z, y = H / 2 + (oy + p.y * dh - H / 2) * z;
          p.el.style.left = x.toFixed(1) + 'px'; p.el.style.top = y.toFixed(1) + 'px';
        });
        if (heads.length) pins.forEach(clear);
        lastK = k; lastW = W;
      }
      var push = !RM && maxZ > 0;
      function progress() {
        if (!push || !DESK.matches) return 0;
        var r = wrap.getBoundingClientRect(), vh = window.innerHeight;
        return clamp((vh - r.top) / (vh + r.height), 0, 1);
      }
      function update(force) { var k = progress(); if (force || Math.abs(k - lastK) > 0.001 || wrap.clientWidth !== lastW) place(k); }
      if (img.complete) update(true); else img.addEventListener('load', function () { update(true); });
      window.addEventListener('resize', function () { update(true); });
      if (push) onFrame(function () { update(false); });
    });
  }

  /* ---------- 0. forms: role options + ?role= preselect, placeholder FAQs, stray placeholders ---------- */
  var ROLES = [['engineering', 'Engineering'], ['programming', 'Programming'], ['field-startups', 'Field startups'], ['not-sure', 'Not sure yet']];
  function forms() {
    var sel = document.getElementById('Role');
    if (sel && sel.tagName === 'SELECT') {
      var opts = sel.options, pending = opts.length < 2, i;
      for (i = 0; i < opts.length; i++) if (/COPY PENDING/i.test(opts[i].text)) pending = true;
      if (pending) {
        while (sel.options.length) sel.remove(0);
        ROLES.forEach(function (r) { var o = document.createElement('option'); o.value = r[0]; o.text = r[1]; sel.add(o); });
        sel.value = 'not-sure';
      }
      var m = /[?&]role=([^&#]*)/.exec(window.location.search), want = m ? decodeURIComponent(m[1].replace(/\+/g, ' ')).toLowerCase() : '';
      if (want) {
        for (i = 0; i < sel.options.length; i++) {
          var o2 = sel.options[i];
          if (o2.value.toLowerCase() === want || o2.text.toLowerCase().replace(/\s+/g, '-') === want) { sel.selectedIndex = i; break; }
        }
      }
      /* v1.10.0 (Ben's QA: the three careers cards looked like they all went to the same form): the intro under
         "Apply to ASI" names the chosen role, so it reads at the top of the form. No role, or "Not sure yet": unchanged. */
      var host = sel.closest('section') || document, intro = $('[data-asi-role-intro]', host);
      if (!intro) intro = $$('p', host).filter(function (p) { return /attach your resume/i.test(p.textContent); })[0];
      if (intro) {
        var lead = document.createElement('span'); lead.className = 'asi-role-lead'; intro.insertBefore(lead, intro.firstChild);
        var say = function () {
          var o = sel.options[sel.selectedIndex], real = o && o.value && !/not-sure|not listed/i.test(o.value);
          lead.textContent = real ? 'You\u2019re applying for ' + o.text.toLowerCase() + '. ' : '';
        };
        say(); sel.addEventListener('change', say);
      }
    }
    $$('.faq-item').forEach(function (it) {
      var a = $('.faq-a', it);
      if (a && /^\s*\[COPY PENDING/i.test(a.textContent)) { it.style.display = 'none'; it.setAttribute('data-asi-pending', ''); }
    });
    /* v1.15.0: "E-House" stays on one line in page titles (non-breaking hyphen; the page source keeps the plain one). */
    $$('h1').forEach(function (h) { h.childNodes.forEach(function (n) { if (n.nodeType === 3 && /E-House/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/E-House/g, 'E\u2011House'); }); });
    /* v1.15.0: Webflow left the labels' "for" empty (and the upload button's pointing at no field). */
    $$('form label').forEach(function (l) {
      var up = l.closest('.w-file-upload');
      if (up) { var fi = $('input[type=file]', up); if (fi && fi.id) l.setAttribute('for', fi.id); return; }
      if (l.getAttribute('for')) return;
      var f = l.parentNode && $('input:not([type=hidden]):not([type=file]), select, textarea', l.parentNode);
      if (f) { if (!f.id) f.id = 'asi-f-' + (f.name || 'field').toLowerCase().replace(/[^a-z0-9]+/g, '-'); l.setAttribute('for', f.id); }
    });
    $$('input[placeholder="Example text"], textarea[placeholder="Example text"]').forEach(function (f) { f.removeAttribute('placeholder'); });
  }

  /* ---------- 0c. careers apply modal (v1.10.0, Ben: "the job cards should open an apply form modal") ----------
     On the page that holds the application section (#apply, Contact), its content moves into a modal and the
     section is hidden. Careers card links (…?role=x#apply) open the modal with that role chosen; arriving on
     /contact?role=x#apply (Home's cards) opens it on load. The form is moved, not copied, so Webflow's form
     handling stays bound. Esc, the close button or a click outside closes it; focus returns to the card. */
  function careersModal() {
    var sec = document.getElementById('apply'), sel = document.getElementById('Role');
    if (!sec || !sel) return;
    var inner = sec.firstElementChild; if (!inner) return;
    var bg = getComputedStyle(sec).backgroundColor;
    var wrap = document.createElement('div'); wrap.className = 'asi-modal'; wrap.setAttribute('hidden', '');
    var dlg = document.createElement('div'); dlg.className = 'asi-modal-dialog'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
    dlg.style.backgroundColor = bg && bg !== 'rgba(0, 0, 0, 0)' ? bg : '#f4f3f2';
    var h = $('h2, h3', inner); if (h) { if (!h.id) h.id = 'asi-apply-title'; dlg.setAttribute('aria-labelledby', h.id); }
    var x = document.createElement('button'); x.type = 'button'; x.className = 'asi-modal-x'; x.setAttribute('aria-label', 'Close');
    x.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>';
    dlg.appendChild(x); dlg.appendChild(inner); wrap.appendChild(dlg); document.body.appendChild(wrap);
    sec.style.display = 'none'; sec.setAttribute('data-asi-moved', 'modal');
    $$('.asi-rv', dlg).forEach(function (e) { e.classList.remove('asi-rv'); e.style.opacity = ''; e.style.transform = ''; });
    var back = null, open = false, T = null;
    function setRole(r) {
      if (!r) return;
      for (var i = 0; i < sel.options.length; i++) { var o = sel.options[i]; if (o.value.toLowerCase() === r || o.text.toLowerCase().replace(/\s+/g, '-') === r) { sel.selectedIndex = i; break; } }
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
    function show(r, from) {
      setRole(r); back = from || document.activeElement; clearTimeout(T);
      wrap.removeAttribute('hidden'); document.documentElement.classList.add('asi-modal-lock');
      void wrap.offsetHeight; wrap.classList.add('is-open'); open = true;
      dlg.scrollTop = 0;
      T = setTimeout(function () { var f = $('input:not([type=hidden]), select, textarea', dlg); if (f) try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } }, RM ? 0 : 320);
    }
    function hide() {
      if (!open) return; open = false; clearTimeout(T);
      wrap.classList.remove('is-open'); document.documentElement.classList.remove('asi-modal-lock');
      T = setTimeout(function () { wrap.setAttribute('hidden', ''); }, RM ? 0 : 420);
      if (back && back.focus) try { back.focus({ preventScroll: true }); } catch (e) {}
      if (history.replaceState && /#apply/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    }
    x.addEventListener('click', hide);
    wrap.addEventListener('mousedown', function (e) { if (e.target === wrap) hide(); });
    document.addEventListener('keydown', function (e) {
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); hide(); return; }
      if (e.key === 'Tab') {   /* keep focus inside the dialog */
        var f = $$('button, input:not([type=hidden]), select, textarea, a[href]', dlg).filter(function (n) { return n.offsetParent !== null; });
        if (!f.length) return; var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    /* careers links on this page open the modal instead of loading the page (capture: ahead of anchors() and Webflow) */
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href*="#apply"]'); if (!a) return;
      if (a.pathname.replace(/\/$/, '') !== location.pathname.replace(/\/$/, '')) return;
      var m = /[?&]role=([^&#]*)/.exec(a.search);
      e.preventDefault(); e.stopPropagation();
      show(m ? decodeURIComponent(m[1]).toLowerCase() : '', a);
    }, true);
    if (/^#apply$/.test(location.hash)) {
      if (history.scrollRestoration) history.scrollRestoration = 'manual';
      var m0 = /[?&]role=([^&#]*)/.exec(location.search);
      setTimeout(function () { show(m0 ? decodeURIComponent(m0[1]).toLowerCase() : '', null); }, 60);
    }
  }

  /* ---------- 1. nav: services dropdown + mobile menu ---------- */
  function navMenus() {
    $$('[data-asi-dd]').forEach(function (dd) {
      var menu = $('.nav-dd-menu', dd); if (!menu) return;
      var t;
      function open() { clearTimeout(t); menu.classList.add('asi-open'); requestAnimationFrame(function () { menu.classList.add('asi-show'); }); }
      function close() { t = setTimeout(function () { menu.classList.remove('asi-show'); setTimeout(function () { if (!menu.classList.contains('asi-show')) menu.classList.remove('asi-open'); }, 200); }, 120); }
      dd.addEventListener('mouseenter', open); dd.addEventListener('mouseleave', close);
      dd.addEventListener('focusin', open); dd.addEventListener('focusout', close);
    });
    $$('[data-asi-menu]').forEach(function (btn) {
      var nav = btn.closest('.nav'), panel = nav && $('.nav-mobile', nav); if (!panel) return;
      btn.setAttribute('aria-expanded', 'false');
      function set(on) {
        slide(panel, 'asi-open', on, true);
        btn.setAttribute('aria-expanded', on ? 'true' : 'false');
        btn.textContent = on ? 'Close' : 'Menu';
      }
      /* v1.7.2: the button is a link to "#"; without preventDefault a tap could jump the page to the top */
      btn.addEventListener('click', function (e) { e.preventDefault(); set(!panel.classList.contains('asi-open') || panel.__asiClosing); });
      $$('a:not([data-asi-mgroup])', panel).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    });
  }

  /* v1.7.2 (Ben: "make the menu opening a smooth eased animation"): open or close a block that is display:none until
     it has class `cls`, by easing its height (and padding) to the content's height while it fades in; with stagger,
     its children follow one after another. Closing runs the same in reverse, then drops the class. */
  var SLIDE = '.5s cubic-bezier(.22,.8,.24,1)';
  function slide(el, cls, open, stagger) {
    clearTimeout(el.__asiT);
    var kids = stagger ? $$(':scope > *', el).filter(function (k) { return k.offsetParent !== null || open; }) : [];
    if (RM) {
      el.classList.toggle(cls, open); el.__asiClosing = false;
      ['height', 'paddingTop', 'paddingBottom', 'opacity', 'overflow', 'transition'].forEach(function (p) { el.style[p] = ''; });
      kids.forEach(function (k) { k.style.opacity = ''; k.style.transform = ''; k.style.transition = ''; });
      return;
    }
    var was = el.classList.contains(cls) && !el.__asiClosing, from = el.classList.contains(cls) ? el.getBoundingClientRect().height : 0;
    el.__asiClosing = !open;
    el.classList.add(cls);
    el.style.transition = 'none'; el.style.overflow = 'hidden';
    var to = 0;
    if (open) { el.style.height = ''; el.style.paddingTop = ''; el.style.paddingBottom = ''; to = el.getBoundingClientRect().height; }
    el.style.height = from + 'px';
    if (!was && open && !from) { el.style.paddingTop = el.style.paddingBottom = '0px'; el.style.opacity = '0'; }
    if (stagger && open && !was) kids.forEach(function (k) { k.style.transition = 'none'; k.style.opacity = '0'; k.style.transform = 'translateY(-8px)'; });
    void el.offsetHeight;
    el.style.transition = 'height ' + SLIDE + ',padding ' + SLIDE + ',opacity .35s ' + EASE;
    el.style.height = to + 'px';
    el.style.paddingTop = el.style.paddingBottom = open ? '' : '0px';
    el.style.opacity = open ? '1' : '0';
    kids.forEach(function (k, i) {
      k.style.transition = 'opacity .35s ' + EASE + ' ' + (open ? 0.06 + i * 0.04 : 0) + 's,transform .4s ' + EASE + ' ' + (open ? 0.06 + i * 0.04 : 0) + 's';
      k.style.opacity = open ? '1' : '0'; k.style.transform = open ? 'none' : 'translateY(-4px)';
    });
    el.__asiT = setTimeout(function () {
      if (!open) { el.classList.remove(cls); el.__asiClosing = false; }
      ['height', 'paddingTop', 'paddingBottom', 'opacity', 'overflow', 'transition'].forEach(function (p) { el.style[p] = ''; });
      kids.forEach(function (k) { k.style.opacity = ''; k.style.transform = ''; k.style.transition = ''; });
    }, open ? 560 + kids.length * 40 : 520);
  }

  /* ---------- 1b. nav v2 (v1.6.0): the bar narrows on scroll and its menus open inside it ----------
     .nav[data-asi-nav] holds triggers [data-asi-panel="id"] and, in .nav-panels, panels [data-asi-panel-id="id"].
     Desktop (992+): past 80 px of scroll the bar takes .is-narrow (Webflow combo: narrow width, logo clipped to the
     ASI mark). Opening a panel widens the bar again (.is-open), grows .nav-panels to the panel's height and fades
     the panel in (.is-open then .is-shown). Hover opens after a short delay; touch opens on the first tap and
     follows the link on the second; Enter, Space or ArrowDown opens from the keyboard, arrows move through the
     links, Esc closes and returns focus. Rows with data-asi-preview="url" swap the panel's preview picture.
     Phones keep the Menu panel; [data-asi-mgroup] buttons there open and close their group. */
  function navPanels() {
    $$('[data-asi-mgroup]').forEach(function (b) {
      var g = b.parentNode; b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var on = g.classList.toggle('is-open'), list = $('.nav-mgroup-list', g);
        $$('.nav-caret', g).forEach(function (x) { x.classList.toggle('is-open', on); });
        if (list) slide(list, 'is-open', on, true);   /* v1.7.2: groups ease open and shut too */
        b.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    });
    var nav = $('.nav[data-asi-nav]'); if (!nav) return;
    var logo = $('.nav-logo-link', nav), box = $('.nav-panels', nav);
    var triggers = $$('[data-asi-panel]', nav), panels = {};
    $$('[data-asi-panel-id]', nav).forEach(function (p) { panels[p.getAttribute('data-asi-panel-id')] = p; });
    if (!box || !triggers.length) return;
    var HOVER = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : !TOUCH;
    var cur = null, tOpen = null, tClose = null, narrow = false;
    function trig(id) { return triggers.filter(function (t) { return t.getAttribute('data-asi-panel') === id; })[0]; }
    triggers.forEach(function (t) { t.setAttribute('aria-haspopup', 'true'); t.setAttribute('aria-expanded', 'false'); var p = panels[t.getAttribute('data-asi-panel')]; if (p) { p.id = p.id || 'asi-panel-' + t.getAttribute('data-asi-panel'); t.setAttribute('aria-controls', p.id); } });
    function setNarrow(n) { narrow = n; [nav, logo].forEach(function (e) { if (e) e.classList.toggle('is-narrow', n && !cur); }); }
    /* Webflow combos can't reach descendants, so the trigger's caret carries the state too */
    function active(t, on) { t.classList.toggle('is-active', on); $$('.nav-caret', t).forEach(function (c) { c.classList.toggle('is-active', on); }); }
    /* narrow past 120 px, widen again under 60 px: no flicker while the page rests near the threshold */
    function wantNarrow() { var y = window.scrollY; return DESK.matches && (narrow ? y > 60 : y > 120); }
    function links(p) { return $$('a', p); }
    function open(id, focusFirst) {
      clearTimeout(tClose); clearTimeout(tOpen);
      var p = panels[id]; if (!p || !DESK.matches) return;
      if (cur && cur !== id) { panels[cur].classList.remove('is-shown'); panels[cur].classList.remove('is-open'); }
      cur = id;
      /* opening from the narrow bar: measure the panel at the bar's full width (states swapped without easing,
         then put back), so its height is right from the start while the bar eases wide around it */
      var full = 0;
      if (nav.classList.contains('is-narrow')) {
        var tn = nav.style.transition, tl = logo ? logo.style.transition : '';
        nav.style.transition = 'none'; if (logo) logo.style.transition = 'none';
        [nav, logo].forEach(function (e) { if (e) e.classList.remove('is-narrow'); });
        full = box.clientWidth;
        [nav, logo].forEach(function (e) { if (e) e.classList.add('is-narrow'); });
        void nav.offsetWidth;
        nav.style.transition = tn; if (logo) logo.style.transition = tl;
      }
      [nav, logo].forEach(function (e) { if (e) e.classList.remove('is-narrow'); });
      nav.classList.add('is-open');
      triggers.forEach(function (t) { var on = t === trig(id); active(t, on); t.setAttribute('aria-expanded', on ? 'true' : 'false'); });
      p.classList.add('is-open');
      if (full) { p.style.width = full + 'px'; clearTimeout(p.__asiW); p.__asiW = setTimeout(function () { p.style.width = ''; if (cur === id) box.style.height = p.offsetHeight + 'px'; }, 900); }
      box.style.height = p.offsetHeight + 'px';
      requestAnimationFrame(function () { p.classList.add('is-shown'); });
      if (!p.__asiPrev) preview(p);
      if (focusFirst) { var a = links(p)[0]; if (a) a.focus(); }
    }
    function close(returnFocus) {
      clearTimeout(tOpen); if (!cur) return;
      var id = cur, p = panels[id];
      p.classList.remove('is-shown'); box.style.height = '0px';
      cur = null; nav.classList.remove('is-open');
      triggers.forEach(function (t) { active(t, false); t.setAttribute('aria-expanded', 'false'); });
      setTimeout(function () { if (cur !== id) p.classList.remove('is-open'); }, RM ? 0 : 420);
      setNarrow(wantNarrow());
      if (returnFocus) { var t = trig(id); if (t) t.focus(); }
    }
    /* preview picture: one stacked <img> per row, faded in on hover or focus */
    function preview(p) {
      p.__asiPrev = true;
      var frame = $('.nav-preview', p); if (!frame) return;
      var rows = $$('[data-asi-preview]', p), imgs = [];
      rows.forEach(function (r, i) {
        var im = document.createElement('img'); im.src = r.getAttribute('data-asi-preview'); im.alt = ''; im.className = 'nav-preview-img' + (i === 0 ? ' is-on' : '');
        im.setAttribute('loading', 'eager'); frame.appendChild(im); imgs.push(im);
        function on() { imgs.forEach(function (x, j) { x.classList.toggle('is-on', j === i); }); rows.forEach(function (x, j) { x.classList.toggle('is-hover', j === i); }); }
        r.addEventListener('mouseenter', on); r.addEventListener('focus', on);
      });
      if (rows[0]) rows[0].classList.add('is-hover');
    }
    triggers.forEach(function (t) {
      var id = t.getAttribute('data-asi-panel');
      if (HOVER) {
        t.addEventListener('mouseenter', function () { clearTimeout(tClose); clearTimeout(tOpen); if (cur) open(id); else tOpen = setTimeout(function () { open(id); }, 140); });
        t.addEventListener('mouseleave', function () { clearTimeout(tOpen); });
      } else {
        t.addEventListener('click', function (e) { if (DESK.matches && cur !== id) { e.preventDefault(); open(id); } });
      }
      t.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { if (cur !== id || e.key === 'ArrowDown') { e.preventDefault(); open(id, true); } }
        else if (e.key === 'Escape') close(true);
      });
    });
    if (HOVER) {
      nav.addEventListener('mouseenter', function () { clearTimeout(tClose); });
      nav.addEventListener('mouseleave', function () { clearTimeout(tOpen); tClose = setTimeout(function () { close(false); }, 260); });
    }
    nav.addEventListener('keydown', function (e) {
      if (!cur) return;
      if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var list = links(panels[cur]), i = list.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault(); list[(i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].focus();
    });
    nav.addEventListener('focusout', function (e) { if (cur && e.relatedTarget && !nav.contains(e.relatedTarget)) close(false); });
    document.addEventListener('click', function (e) { if (cur && !nav.contains(e.target)) close(false); });
    window.addEventListener('resize', function () { if (cur) { if (!DESK.matches) close(false); else box.style.height = panels[cur].offsetHeight + 'px'; } });
    setNarrow(wantNarrow());
    onFrame(function () { var n = wantNarrow(); if (n !== narrow) setNarrow(n); });
  }

  /* ---------- 2. scroll reveals (cards, headings, rows) ---------- */
  function hScroller(el) {
    for (var a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      var ox = getComputedStyle(a).overflowX;
      if ((ox === 'auto' || ox === 'scroll') && a.scrollWidth > a.clientWidth + 2) return a;
    }
    return null;
  }
  function reveals() {
    if (RM || !('IntersectionObserver' in window)) return;
    var first = document.body.querySelector('section, [class*="hero"]');
    var sel = 'h2, .btn-row, .faq-item, .card, [class*="-card"]:not(.glass-card), [class*="-row"]:not([data-asi-item])';
    var els = $$(sel).filter(function (el) {
      return !el.closest('.nav, .footer, .cta-band, [data-asi-chips], [data-asi-cascade], [data-asi-stack]') && !(first && first.contains(el)) && !el.closest('.asi-rv') && el.offsetParent !== null;
    });
    els.forEach(function (el) { el.classList.add('asi-rv'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        /* v1.0.6: items inside a horizontal scroll row (phone/tablet carousels) never cross the viewport
           vertically on their own, so the first one in view reveals the whole row. */
        var sc = hScroller(e.target);
        var group = sc ? $$('.asi-rv', sc).filter(function (x) { return !x.classList.contains('asi-in'); }) : [e.target];
        group.forEach(function (el, gi) {
          var sibs = el.parentNode ? $$(':scope > .asi-rv', el.parentNode) : [el];
          var i = sc ? gi : Math.max(0, sibs.indexOf(el));
          el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
          el.classList.add('asi-in');
          io.unobserve(el);
          /* v1.0.3: strip the reveal classes once done, so designed opacity (e.g. dimmed rows) comes back. */
          setTimeout(function () { el.style.transitionDelay = ''; el.classList.remove('asi-rv', 'asi-in'); }, 1400);
        });
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
    /* hero: soft load-in */
    if (first) {
      var heroBits = $$('h1, .glass-card, .btn-row, [data-asi-chips] > *', first);
      heroBits.forEach(function (el, i) { el.classList.add('asi-rv'); setTimeout(function () { el.style.transitionDelay = (150 + i * 90) + 'ms'; el.classList.add('asi-in'); setTimeout(function () { el.style.transitionDelay = ''; el.classList.remove('asi-rv', 'asi-in'); }, 1600); }, 30); });
    }
  }

  /* ---------- 3. display headlines reveal word by word, line by line ---------- */
  function splitHeads() {
    if (RM) return;
    $$('[data-asi-split]').forEach(function (h) {
      if (h.querySelector('.asi-w')) return;
      var text = h.textContent.replace(/\s+/g, ' ').trim(); h.setAttribute('aria-label', text);
      h.innerHTML = text.split(' ').map(function (w) { return '<span class="asi-w" aria-hidden="true"><span class="asi-wi">' + w + '</span></span>'; }).join(' ');
      var words = $$('.asi-wi', h), top = null, line = -1;
      words.forEach(function (w) { var t = w.parentNode.offsetTop; if (t !== top) { top = t; line++; } w.style.transitionDelay = (line * 110 + 40) + 'ms'; });
      inView(h, function (on, e, io) { if (on) { h.classList.add('asi-split-in'); io.disconnect(); } }, { threshold: 0.3 });
    });
  }

  /* ---------- 4. eyebrow dot pulses once when its section arrives ---------- */
  function eyebrowPulse() {
    if (RM) return;
    $$('.eyebrow-dot').forEach(function (d) { inView(d, function (on, e, io) { if (on) { d.classList.add('asi-pulse'); io.disconnect(); } }, { threshold: 1 }); });
  }

  /* ---------- 5. FAQ: one open at a time ---------- */
  function faqs() {
    $$('[data-asi-faq]').forEach(function (list) {
      var items = $$('.faq-item', list);
      var plus = null, minus = null;
      items.forEach(function (it) { var ic = $('.faq-icon', it); if (!ic) return; if (/minus/.test(ic.src)) minus = minus || ic.src; else plus = plus || ic.src; });
      /* v1.9.0 (Ben: "make all the motion for opening FAQs smooth and eased"): the answer's height, padding and
         text ease open and shut together (the one closing and the one opening move at the same time), and the
         +/- icon turns half a turn, swapping at the midpoint. */
      var FAQ = '.52s cubic-bezier(.22,.8,.24,1)', CLEAR = ['height', 'paddingTop', 'paddingBottom', 'opacity', 'transform', 'overflow', 'transition'];
      function set(it, open, anim) {
        var a = $('.faq-a', it), ic = $('.faq-icon', it), q = $('.faq-q', it);
        var was = it.classList.contains('asi-open');
        if (q) q.setAttribute('aria-expanded', open ? 'true' : 'false');
        it.classList.toggle('asi-open', open);
        if (!anim || RM || was === open) {
          if (a) { clearTimeout(a.__asiT); a.classList.toggle('u-hide', !open); CLEAR.forEach(function (k) { a.style[k] = ''; }); }
          if (ic && plus && minus && !ic.__asiG) { ic.src = open ? minus : plus; ic.style.transform = open ? 'rotate(180deg)' : ''; }
          return;
        }
        if (a) {
          clearTimeout(a.__asiT);
          var from = a.classList.contains('u-hide') ? 0 : a.getBoundingClientRect().height;
          a.style.transition = 'none'; a.style.overflow = 'hidden';
          a.classList.remove('u-hide');
          var to = 0;
          if (open) { ['height', 'paddingTop', 'paddingBottom'].forEach(function (k) { a.style[k] = ''; }); to = a.getBoundingClientRect().height; }
          a.style.height = from + 'px';
          if (open && !from) { a.style.paddingTop = a.style.paddingBottom = '0px'; a.style.opacity = '0'; a.style.transform = 'translateY(-6px)'; }
          void a.offsetHeight;
          a.style.transition = 'height ' + FAQ + ',padding ' + FAQ + ',opacity .4s ' + EASE + (open ? ' .08s' : '') + ',transform .5s ' + EASE + (open ? ' .06s' : '');
          a.style.height = to + 'px';
          a.style.paddingTop = a.style.paddingBottom = open ? '' : '0px';
          a.style.opacity = open ? '1' : '0';
          a.style.transform = open ? 'none' : 'translateY(-4px)';
          a.__asiT = setTimeout(function () { if (!open) a.classList.add('u-hide'); CLEAR.forEach(function (k) { a.style[k] = ''; }); }, 600);
        }
        if (ic && plus && minus && !ic.__asiG) {
          clearTimeout(ic.__asiT);
          ic.style.transition = 'transform .5s ' + EASE;
          ic.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
          ic.__asiT = setTimeout(function () { ic.src = open ? minus : plus; }, 170);
        }
      }
      /* v1.14.0: redraw the icon so only the bars turn; the original image is hidden, not removed */
      function iconize(it) {
        var ic = $('.faq-icon', it); if (!ic || ic.__asiG) return;
        var cs = getComputedStyle(ic), w = ic.offsetWidth || 32.6812, h = ic.offsetHeight || w;   /* hidden items: the SVG's own size */
        var sp = document.createElement('span');
        sp.className = 'asi-faq-ic'; sp.setAttribute('aria-hidden', 'true');
        sp.style.width = w + 'px'; sp.style.height = h + 'px'; sp.style.margin = cs.margin; sp.style.alignSelf = cs.alignSelf;
        sp.innerHTML = '<svg viewBox="0 0 32.6812 32.6812" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<rect x="8.93433" y="15.6345" width="14.8125" height="1.4107" fill="#171D22"/>' +
          '<rect class="asi-v" x="15.6352" y="8.93359" width="1.4107" height="14.8125" fill="#171D22"/></svg>';
        ic.parentNode.insertBefore(sp, ic); ic.style.display = 'none'; ic.__asiG = sp;
      }
      items.forEach(function (it) {
        iconize(it);
        var q = $('.faq-q', it); if (!q) return;
        q.setAttribute('role', 'button'); q.setAttribute('tabindex', '0');
        set(it, !$('.faq-a', it) || !$('.faq-a', it).classList.contains('u-hide'));
        function toggle() { var opening = !it.classList.contains('asi-open'); items.forEach(function (o) { if (o !== it) set(o, false, true); }); set(it, opening, true); }
        q.addEventListener('click', toggle);
        q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      });
    });
  }

  /* ---------- 6. carousels: arrows + drag, snap to card ---------- */
  function carousels() {
    $$('[data-asi-carousel]').forEach(function (track) {
      var sec = closestSection(track);
      /* v1.0.6: snap respects the track's own padding (first card sits on the page gutter, not at x=0),
         unless the page set its own scroll-padding. */
      var ownPad = getComputedStyle(track).scrollPaddingLeft !== 'auto';
      function pad() { if (ownPad) return; var s = getComputedStyle(track); track.style.scrollPaddingLeft = s.paddingLeft; track.style.scrollPaddingRight = s.paddingRight; }
      pad(); window.addEventListener('resize', pad);
      function step() { var c = $$(':scope > *', track).filter(function (k) { return k.offsetWidth > 0; })[0]; if (!c) return track.clientWidth * 0.8; var gap = parseFloat(getComputedStyle(track).columnGap) || 20; return c.getBoundingClientRect().width + gap; }
      var prev = $('[data-asi-prev]', sec), next = $('[data-asi-next]', sec);
      if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: RM ? 'auto' : 'smooth' }); });
      if (next) next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: RM ? 'auto' : 'smooth' }); });
      if (TOUCH) return;
      var down = false, x0 = 0, s0 = 0, moved = 0;
      track.addEventListener('pointerdown', function (e) { if (e.button !== 0) return; down = true; moved = 0; x0 = e.clientX; s0 = track.scrollLeft; });
      window.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - x0; moved = Math.max(moved, Math.abs(dx)); if (moved > 4) { track.classList.add('asi-drag'); track.scrollLeft = s0 - dx; } });
      window.addEventListener('pointerup', function () {
        if (!down) return; down = false;
        if (track.classList.contains('asi-drag')) { var w = step(), target = Math.round(track.scrollLeft / w) * w; track.classList.remove('asi-drag'); track.scrollTo({ left: target, behavior: 'smooth' }); }
      });
      track.addEventListener('click', function (e) { if (moved > 4) { e.preventDefault(); e.stopPropagation(); } }, true);
      $$('img', track).forEach(function (i) { i.setAttribute('draggable', 'false'); });
    });
  }

  /* ---------- 7. selectors / steppers / tabs with paired panes ---------- */
  function wireSet(root, opts) {
    var items = $$('[data-asi-item]', root).filter(function (it) { return it.closest(opts.scope) === root; });
    if (items.length < 2) return;
    var sec = closestSection(root);
    var panes = $$('[data-asi-pane]', opts.scope === '[data-asi-selector]' ? sec : root);
    var a = activeClassOf(items), cur = a.idx, timer = null, touched = false;
    if (panes.length === items.length) {
      var host = panes[0].parentNode; if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    }
    /* v1.0.4: the active vs inactive look is learned from the markup, for the row and every element inside it
       (e.g. a title that swaps t-step / t-step-active, a description hidden with u-hide). On each change the
       class differences move with the selection. */
    var other = a.idx === 0 ? 1 : 0;
    function nodes(el) { return [el].concat($$('*', el)); }
    function cls(n) { return typeof n.className === 'string' ? n.className.split(/\s+/) : []; }
    var tplA = nodes(items[a.idx]), tplI = nodes(items[other]), diffs = [];
    if (tplA.length === tplI.length) {
      tplA.forEach(function (n, k) {
        var ca = cls(n), ci = cls(tplI[k]);
        var onA = ca.filter(function (c) { return c && ci.indexOf(c) < 0; }), onI = ci.filter(function (c) { return c && ca.indexOf(c) < 0; });
        if (onA.length || onI.length) diffs.push({ k: k, a: onA, i: onI });
      });
    }
    function show(i) {
      cur = i;
      items.forEach(function (it, k) {
        var ns = nodes(it);
        if (diffs.length && ns.length === tplA.length) {
          diffs.forEach(function (d) { var n = ns[d.k]; d.a.concat(d.i).forEach(function (c) { n.classList.remove(c); }); (k === i ? d.a : d.i).forEach(function (c) { n.classList.add(c); }); });
        } else if (a.cls) it.classList.toggle(a.cls, k === i); else it.style.opacity = k === i ? '1' : '.45';
        it.setAttribute('aria-selected', k === i ? 'true' : 'false');
      });
      /* v1.0.2: panes hidden with u-hide in the Designer are handed to the crossfade instead. */
      if (panes.length === items.length) panes.forEach(function (p, k) { p.classList.remove('u-hide'); p.classList.toggle('asi-pane-off', k !== i); });
      /* v1.1.0 (R-09): a pane that holds a chart regrows its bars each time it is shown. */
      if (ready && panes[i]) { var ch = $('[data-asi-chart]', panes[i]); if (ch && ch.__asiGrow) ch.__asiGrow(); }
    }
    var ready = false;
    items.forEach(function (it, k) {
      it.setAttribute('tabindex', '0'); it.setAttribute('role', 'tab');
      it.addEventListener(opts.hover && !TOUCH ? 'mouseenter' : 'click', function (e) {
        if (it.tagName === 'A' && !opts.hover && cur !== k) e.preventDefault();
        touched = true; show(k);
      });
      it.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); touched = true; show(k); } });
    });
    show(cur); ready = true;
    if (opts.auto && !RM) {
      var visible = false;
      inView(root, function (on) { visible = on; }, { threshold: 0.3 });
      timer = setInterval(function () { if (visible && !touched && !document.hidden) show((cur + 1) % items.length); }, opts.auto);
    }
  }
  function selectors() { $$('[data-asi-selector]').forEach(function (r) { wireSet(r, { scope: '[data-asi-selector]', auto: 6000 }); }); }
  function accordions() { $$('[data-asi-accordion]').forEach(function (r) { wireSet(r, { scope: '[data-asi-accordion]', hover: true }); }); }

  /* ---------- 8. bar charts grow in, then breathe ---------- */
  function charts() {
    $$('[data-asi-chart]').forEach(function (chart) {
      var bars = $$('[data-asi-bar]', chart);
      /* v1.0.1: Webflow cannot hold inline heights, so bars carry data-asi-value (percent) or a class height. */
      var targets = bars.map(function (b) { var dv = b.getAttribute('data-asi-value'); if (dv) return parseFloat(dv) + '%'; var h = b.style.height; if (h) return h; var ph = b.parentNode.getBoundingClientRect().height; return ph ? (b.getBoundingClientRect().height / ph * 100).toFixed(1) + '%' : getComputedStyle(b).height; });
      if (RM) return;
      bars.forEach(function (b) { b.style.transition = 'none'; b.style.height = '0%'; void b.offsetHeight; b.style.transition = ''; });
      chart.__asiGrow = function () {
        bars.forEach(function (b) { b.style.transition = 'none'; b.style.height = '0%'; void b.offsetHeight; b.style.transition = ''; });
        bars.forEach(function (b, i) { setTimeout(function () { b.style.height = targets[i]; }, 80 + i * 90); });
      };
      inView(chart, function (on, e, io) {
        if (!on) return; io.disconnect();
        bars.forEach(function (b, i) { setTimeout(function () { b.style.height = targets[i]; }, i * 90); });
        setTimeout(function () {
          setInterval(function () {
            if (document.hidden) return;
            bars.forEach(function (b, i) { var t = parseFloat(targets[i]); if (isNaN(t) || !/%$/.test(targets[i])) return; b.style.height = Math.max(4, Math.min(100, t * (0.96 + Math.random() * 0.08))).toFixed(1) + '%'; });
          }, 2600);
        }, 1600);
      }, { threshold: 0.35 });
    });
  }

  /* ---------- 9. counters count up to their printed value ---------- */
  function counters() {
    if (RM) return;
    $$('[data-asi-count]').forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-asi-count')); if (isNaN(target)) return;
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false), node = null, n;
      while ((n = walker.nextNode())) { if (/\d/.test(n.nodeValue)) { node = n; break; } }
      if (!node) return;
      var orig = node.nodeValue, m = orig.match(/[\d,]+(\.\d+)?/); if (!m) return;
      var dec = m[1] ? m[1].length - 1 : 0;
      function paint(v) { node.nodeValue = orig.replace(m[0], v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })); }
      paint(0);
      inView(el, function (on, e, io) {
        if (!on) return; io.disconnect();
        var t0 = performance.now(), dur = 1300;
        (function tick(now) { var p = Math.min(1, (now - t0) / dur); paint(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
      }, { threshold: 0.5 });
    });
  }

  /* ---------- 10. plant diagram hotspots: pulse, preview on hover, pin on click, idle advance ---------- */
  function hotspots() {
    var groups = {};
    $$('[data-asi-hotspot]').forEach(function (h) { var s = closestSection(h); (groups[s.__asiId || (s.__asiId = Math.random())] = groups[s.__asiId] || { sec: s, list: [] }).list.push(h); });
    Object.keys(groups).forEach(function (k) {
      var g = groups[k], tag = $('[data-asi-tag]', g.sec), cur = -1, pinned = false, last = Date.now();
      if (!tag) return;
      var host = tag.offsetParent || tag.parentNode;
      var labelEl = $('p, div', tag) || tag;
      g.list.forEach(function (h) { if (getComputedStyle(h).position === 'static') h.style.position = 'relative'; if (!RM) { var r = document.createElement('span'); r.className = 'asi-ring'; h.appendChild(r); } });
      function show(i) {
        cur = i; last = Date.now();
        var h = g.list[i], hr = h.getBoundingClientRect(), pr = host.getBoundingClientRect();
        var label = h.getAttribute('data-asi-label');
        if (label) { var parts = label.split('|'); var lines = $$('p', tag); if (lines.length >= 2 && parts.length >= 2) { lines[0].textContent = parts[0]; lines[1].textContent = parts[1]; } else if (lines.length) lines[0].textContent = parts[0]; else labelEl.textContent = parts[0]; }
        tag.style.position = 'absolute';
        tag.style.left = (hr.left - pr.left + hr.width / 2 + 14) + 'px';
        tag.style.top = (hr.top - pr.top - tag.offsetHeight - 10) + 'px';
      }
      g.list.forEach(function (h, i) {
        h.setAttribute('tabindex', '0'); h.setAttribute('role', 'button'); if (h.getAttribute('data-asi-label')) h.setAttribute('aria-label', h.getAttribute('data-asi-label').replace('|', ': '));
        if (!TOUCH) h.addEventListener('mouseenter', function () { if (!pinned) show(i); });
        h.addEventListener('click', function () { pinned = true; show(i); });
        h.addEventListener('focus', function () { show(i); });
      });
      window.addEventListener('resize', function () { if (cur > -1) show(cur); });
      if (!RM) setInterval(function () { if (!document.hidden && !pinned && Date.now() - last > 6800) show((cur + 1) % g.list.length); }, 1000);
    });
  }


  /* ---------- 12. live plant layouts: the ASI plant visualizer, embedded where data-asi-live is set ----------
     v1.0.5: the value is the visualizer link's query string. Loads when the slot nears the viewport, fades in
     over the still once it has had time to draw, and hides the page's static dots and tag. Scroll-zoom is off
     (orbit=0) so the page keeps scrolling. Phones and reduced-motion keep the still image. */
  var VIZ = 'https://asi-plant-visualizer.vercel.app/?';
  var VIZ_ORIGIN = 'https://asi-plant-visualizer.vercel.app';
  /* v1.2.0: true when this slot will get the live embed (so the video loop stays off there). */
  function liveAllowed() { return !RM && window.innerWidth >= 768; }
  var liveFrames = [];   /* { f, wrap, sec, on } */
  function postTo(rec, msg) { try { rec.f.contentWindow.postMessage(msg, VIZ_ORIGIN); } catch (e) {} }
  /* Messages from the visualizer: only its own origin, matched to the iframe that sent them. */
  var vizHandlers = {};
  function onViz(type, fn) { (vizHandlers[type] = vizHandlers[type] || []).push(fn); }
  window.addEventListener('message', function (e) {
    if (e.origin !== VIZ_ORIGIN || !e.data || typeof e.data !== 'object') return;
    var rec = null; for (var i = 0; i < liveFrames.length; i++) if (liveFrames[i].f.contentWindow === e.source) rec = liveFrames[i];
    if (!rec) return;
    (vizHandlers[e.data.type] || []).forEach(function (fn) { try { fn(e.data, rec); } catch (er) {} });
  });
  function liveViews() {
    if (!liveAllowed()) return;
    $$('[data-asi-live]').forEach(function (wrap) {
      var q = wrap.getAttribute('data-asi-live'); if (!q) return;
      if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
      var scene = /(^|&)scene=/.test(q);
      var started = false;
      inView(wrap, function (on, e, io) {
        if (!on || started) return; started = true; io.disconnect();
        var f = document.createElement('iframe');
        f.className = 'asi-live'; f.title = wrap.getAttribute('data-asi-live-title') || 'Live plant view';
        f.setAttribute('loading', 'lazy'); f.setAttribute('allow', 'fullscreen');
        f.src = VIZ + q + (/(^|&)bare(&|$)/.test(q) ? '' : '&bare') + '&ui=0&orbit=0';
        var still = $('img', wrap);
        if (still && still.nextSibling) wrap.insertBefore(f, still.nextSibling); else wrap.appendChild(f);
        var rec = { f: f, wrap: wrap, sec: closestSection(wrap), on: false, scene: scene };
        liveFrames.push(rec);
        if (scene) coverFrame(rec, still);
        f.addEventListener('load', function () {
          setTimeout(function () {
            f.classList.add('asi-on'); rec.on = true; if (rec.sec) rec.sec.classList.add('asi-live-on');
            postTo(rec, { type: 'asi:hello' });
            /* R-21: a scene opened frozen on the still's frame starts moving once it has faded in */
            if (scene) setTimeout(function () { postTo(rec, { type: 'asi:play' }); }, 850);
          }, 1800);
        });
      }, { rootMargin: '300px 0px', threshold: 0 });
    });
  }
  /* R-21: the rock scene is framed like its 3:2 still (object-fit: cover), so the iframe takes the still's
     cover box and the first frame lands on the picture. Page scroll through the hero adds a turn (?spin). */
  function coverFrame(rec, still) {
    var wrap = rec.wrap, f = rec.f;
    wrap.style.overflow = 'hidden';
    function fit() {
      var W = wrap.clientWidth, H = wrap.clientHeight, ar = 1.5;
      if (still && still.naturalWidth) ar = still.naturalWidth / still.naturalHeight;
      var k = Math.max(W / ar, H), bw = k * ar, bh = k;
      f.style.width = bw + 'px'; f.style.height = bh + 'px'; f.style.left = ((W - bw) / 2) + 'px'; f.style.top = ((H - bh) / 2) + 'px';
    }
    fit(); window.addEventListener('resize', fit);
    if (still && !still.complete) still.addEventListener('load', fit);
    var lastP = -1;
    onFrame(function () {
      if (!rec.on) return;
      var r = rec.sec.getBoundingClientRect(), z = zoomOf();
      var p = clamp(-r.top / Math.max(1, r.height), 0, 1); if (z && Math.abs(p - lastP) < 0.002) return;
      lastP = p; postTo(rec, { type: 'asi:scroll', p: p });
    });
  }

  /* R-20: the hero's "Basalt Rock" chips ride on the rocks. The embed posts each rock's card anchor (0..1 of the
     frame, largest rock first). Chips pair with rocks by their printed tonnage. */
  var ROCK_TONS = ['14.45', '10.23', '6.98', '4.52'];
  function liveChips() {
    var first = null;
    onViz('asi:anchors', function (m, rec) {
      if (!rec.scene || !m.pts) return;
      var layer = $('[data-asi-chips]', rec.sec); if (!layer) return;
      if (!rec.chips) {
        rec.chips = layer.__asiRocks || [];
        rec.chips.forEach(function (c) { if (c) c.style.transition = 'opacity .4s'; });
      }
      var f = rec.f, fw = f.offsetWidth, fh = f.offsetHeight, fx = f.offsetLeft, fy = f.offsetTop;
      if (!rec.a0) rec.a0 = m.pts.map(function (q) { return [q[0], q[1]]; });
      /* the scene starts from the still's frame with the chips where Figma put them; once the rocks move, each
         chip eases onto its rock (bottom-left corner just beside the rock's anchor) and then rides it */
      if (!rec.t0 && m.pts.some(function (q, i) { return Math.abs(q[0] - rec.a0[i][0]) + Math.abs(q[1] - rec.a0[i][1]) > 0.002; })) rec.t0 = performance.now();
      var k = rec.t0 ? clamp((performance.now() - rec.t0) / 1400, 0, 1) : 0; k = k * k * (3 - 2 * k);
      rec.chips.forEach(function (c, i) {
        var q = m.pts[i]; if (!c || !q) return;
        var tx = fx + q[0] * fw + 10 - c.offsetLeft, ty = fy + q[1] * fh - 6 - c.offsetHeight - c.offsetTop;
        c.style.transform = 'translate(' + (tx * k).toFixed(1) + 'px,' + (ty * k).toFixed(1) + 'px)';
        c.style.opacity = q[2] === 0 ? '0' : '';
      });
    });
    /* pair chips with rocks by their printed tonnage (before the readings start to drift), then let them drift */
    $$('[data-asi-chips]').forEach(function (layer) {
      if (RM || !$('[data-asi-live*="anchors"]', closestSection(layer))) return;
      layer.__asiRocks = ROCK_TONS.map(function (t) { return $$(':scope > *', layer).filter(function (c) { return c.textContent.indexOf(t) > -1; })[0] || null; });
      $$(':scope > *', layer).forEach(function (c) { driftNumber(c, 0.03, 0.012, 1500); });
    });
  }
  function driftNumber(el, range, step, every) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false), n, node = null;
    while ((n = walker.nextNode())) { if (/\d/.test(n.nodeValue)) { node = n; break; } }
    if (!node) return null;
    var st = { node: node, orig: node.nodeValue, timer: null };
    function arm() {
      var mm = st.orig.match(/\d[\d,]*(\.\d+)?/); if (!mm) return;
      var raw = mm[0].replace(/,/g, ''), bv = parseFloat(raw), dec = mm[1] ? mm[1].length - 1 : 0, v = bv;
      var lo = bv * (1 - range), hi = bv * (1 + range);
      if (dec === 0 && hi - lo < 2) { lo = Math.max(0, bv - 1); hi = bv + 1; }
      clearInterval(st.timer);
      st.timer = setInterval(function () {
        if (document.hidden) return;
        v = clamp(v + (Math.random() - 0.5) * bv * step * 2, lo, hi);
        var txt = dec ? v.toFixed(dec) : String(Math.round(v));
        if (/,/.test(mm[0])) txt = Number(txt).toLocaleString('en-US');
        st.node.nodeValue = st.orig.replace(mm[0], txt);
      }, every + Math.random() * 900);
    }
    st.reset = function (text) { st.orig = text; st.node.nodeValue = text; if (!RM) arm(); };
    if (!RM) arm();
    return st;
  }

  /* R-23 / R-27: cards that follow the live plant. Any [data-asi-follow-*] field in a section with a live plant
     shows the item the embed has selected (hover, click or idle advance there). Section arrows step the embed.
     Without the embed (phones, reduced motion) the card keeps its designed default item; arrows cycle the same
     items locally. Item copy and renders come from the plant visualizer (Site Tracking). */
  var VIZ_IMG = VIZ_ORIGIN + '/section/';
  var PLANT_ITEMS = [
    { id: 'hopper', label: 'Dump hopper', sub: 'Level-driven feed', body: 'Hopper level sets the feeder speed, so the primary runs choke-fed instead of starving and flooding.', metric: ['Dump hopper', 74, '% level'] },
    { id: 'jaw', label: 'Primary jaw', sub: 'Motor load, live', body: 'Motor load and chamber level stream to the control room, so the feeder backs off before a stall, not after.', metric: ['Primary jaw CR-1', 212, 'A'] },
    { id: 'pile', label: 'Surge pile', sub: 'Tonnage on hand', body: 'Belt scales keep a running tonnage for every pile, ready for the morning report without a walk around the yard.', metric: ['Surge pile', 1240, 'Tons'] },
    { id: 'screen', label: 'Screens', sub: 'Vibration and bearing heat', body: 'Vibration and temperature are trended on every deck, so wear shows up as a curve on a screen, not a shutdown.', metric: ['Screen SC-1', 71, 'A'] },
    { id: 'cone', label: 'Cone crushers', sub: 'Setting held to spec', body: 'Setting, power draw and cavity level are logged continuously, and the automation trims the setting to keep the product in spec.', metric: ['Secondary cone CR-2', 238, 'A'] },
    { id: 'stacker', label: 'Radial stackers', sub: 'Pile patterns, automated', body: 'Stackers swing and raise on a programmed pattern, so piles stay clean and segregation stays low.', metric: ['Stacker S-1', 22, 'A'] },
    { id: 'ehouse', label: 'E-House', sub: 'The plant in one room', body: 'Drives, controls and power distribution sit together in one prefabricated house, wired and tested before it ships.', metric: ['E-House', 412, 'kW'] }
  ];
  function fmtMetric(v, unit) { return (v >= 1000 ? Number(v).toLocaleString('en-US') : String(v)) + ' ' + unit; }
  function followers() {
    var groups = [];
    $$('[data-asi-follow-label],[data-asi-follow-body],[data-asi-follow-img],[data-asi-follow-metric]').forEach(function (el) {
      var sec = closestSection(el), g = null;
      for (var i = 0; i < groups.length; i++) if (groups[i].sec === sec) g = groups[i];
      if (!g) { g = { sec: sec, idx: 0, drift: null }; groups.push(g); }
    });
    groups.forEach(function (g) {
      var f = function (k) { return $$('[data-asi-follow-' + k + ']', g.sec); };
      var metricEl = f('metric')[0];
      if (metricEl) g.drift = driftNumber(metricEl, 0.03, 0.01, 1600);
      /* the images' rendering box stays put while the picture swaps */
      g.apply = function (it) {
        f('label').forEach(function (e) { e.textContent = it.label; });
        f('sub').forEach(function (e) { e.textContent = it.sub; });
        f('body').forEach(function (e) { e.textContent = it.body; });
        f('metric-label').forEach(function (e) { e.textContent = it.metric[0]; });
        if (g.drift) g.drift.reset(fmtMetric(it.metric[1], it.metric[2])); else if (metricEl) metricEl.textContent = fmtMetric(it.metric[1], it.metric[2]);
        f('img').forEach(function (e) {
          var src = it.image || (VIZ_IMG + it.id + '.png');
          if (e.getAttribute('src') === src) return;
          e.removeAttribute('srcset'); e.removeAttribute('sizes');
          e.style.transition = 'opacity .25s'; e.style.opacity = '0';
          var im = new Image(); im.onload = im.onerror = function () { e.src = src; e.alt = it.label + ' render'; e.style.opacity = ''; }; im.src = src;
        });
      };
      /* arrows: step the embed when it is live, else the local list. Capture phase, so the page's carousel
         stepping and the href="#" jump never run for these. */
      g.sec.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('[data-asi-prev],[data-asi-next]'); if (!a || !g.sec.contains(a)) return;
        e.preventDefault(); e.stopPropagation();
        var dir = a.hasAttribute('data-asi-next') ? 1 : -1, rec = liveOf(g.sec);
        if (rec) postTo(rec, { type: dir > 0 ? 'asi:next' : 'asi:prev' });
        else { g.idx = (g.idx + dir + PLANT_ITEMS.length) % PLANT_ITEMS.length; g.apply(PLANT_ITEMS[g.idx]); }
      }, true);
    });
    function liveOf(sec) { for (var i = 0; i < liveFrames.length; i++) if (liveFrames[i].sec === sec && liveFrames[i].on && !liveFrames[i].scene) return liveFrames[i]; return null; }
    onViz('asi:select', function (m, rec) {
      groups.forEach(function (g) {
        if (g.sec !== rec.sec || !m.id) return;
        var base = null; for (var i = 0; i < PLANT_ITEMS.length; i++) if (PLANT_ITEMS[i].id === m.id) { base = PLANT_ITEMS[i]; g.idx = i; }
        var it = {
          id: m.id, label: m.label || (base && base.label) || m.id, sub: m.sub || (base && base.sub) || '',
          body: m.body || (base && base.body) || '', image: m.image,
          metric: m.metric ? [m.metric.label, m.metric.value, m.metric.unit] : (base ? base.metric : ['', '', ''])
        };
        g.apply(it);
      });
    });
  }

  /* ---------- 11. video loops over still images; hero chips track the drone footage ---------- */
  function videos() {
    if (RM || !BASE) return;
    var saveData = navigator.connection && navigator.connection.saveData;
    $$('[data-asi-video]').forEach(function (wrap) {
      var slot = SLOT[wrap.getAttribute('data-asi-video')]; if (slot && slot.vimeo && !saveData) return vimeoBg(wrap, slot);
      var key = slot && slot.v; if (!key || !VIDEO[key] || saveData) return;
      if (wrap.hasAttribute('data-asi-live') && liveAllowed()) return;   /* v1.2.0: the live scene replaces the loop */
      var still = $('img', wrap);
      if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
      var v = document.createElement('video');
      v.className = 'asi-video'; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'none';
      v.setAttribute('aria-hidden', 'true');
      if (still) { var cs = getComputedStyle(still); v.style.objectFit = cs.objectFit || 'cover'; v.style.objectPosition = cs.objectPosition; v.style.borderRadius = cs.borderRadius; }
      if (slot.filter) v.style.filter = slot.filter;
      v.src = BASE + VIDEO[key];
      if (still && still.nextSibling) wrap.insertBefore(v, still.nextSibling); else wrap.appendChild(v);
      v.addEventListener('playing', function () { v.classList.add('asi-on'); });
      inView(wrap, function (on) { if (on) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }, { threshold: 0.05 });
      if (key === 'hero-drone') trackChips(wrap, v);
    });
  }
  /* v1.12.0: a Vimeo film as a cover-fit background (Vimeo's background mode: muted, looped, no controls).
     The still stays underneath; the film fades in once playback passes slot.showAt (after its fade from black). */
  function vimeoBg(wrap, slot) {
    if (wrap.hasAttribute('data-asi-live') && liveAllowed()) return;
    var still = $('img', wrap);
    if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
    var box = document.createElement('div'); box.className = 'asi-vimeo'; box.setAttribute('aria-hidden', 'true');
    if (still) box.style.borderRadius = getComputedStyle(still).borderRadius;
    var f = document.createElement('iframe');
    f.title = ''; f.setAttribute('tabindex', '-1'); f.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    box.appendChild(f);
    if (still && still.nextSibling) wrap.insertBefore(box, still.nextSibling); else wrap.appendChild(box);
    var ar = slot.ar || 16 / 9;
    function fit() { var w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; if (w / h > ar) { f.style.width = w + 'px'; f.style.height = Math.ceil(w / ar) + 'px'; } else { f.style.height = h + 'px'; f.style.width = Math.ceil(h * ar) + 'px'; } }
    fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener('resize', fit);
    function post(method, value) { if (f.contentWindow) f.contentWindow.postMessage(JSON.stringify(value === undefined ? { method: method } : { method: method, value: value }), 'https://player.vimeo.com'); }
    window.addEventListener('message', function (e) {
      if (e.source !== f.contentWindow || !/^https:\/\/player\.vimeo\.com$/.test(e.origin)) return;
      var d = e.data; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (x) { return; } }
      if (!d || !d.event) return;
      if (d.event === 'ready') { post('addEventListener', 'playProgress'); post('addEventListener', 'timeupdate'); }
      if ((d.event === 'playProgress' || d.event === 'timeupdate') && d.data && d.data.seconds >= (slot.showAt || 0)) box.classList.add('asi-on');
    });
    var started = false;
    inView(wrap, function (on) {
      if (on && !started) { started = true; f.src = 'https://player.vimeo.com/video/' + slot.vimeo + '?background=1&autoplay=1&loop=1&muted=1&playsinline=1&autopause=0&dnt=1'; return; }
      if (started) post(on ? 'play' : 'pause');
    }, { threshold: 0.05 });
  }
  function trackChips(root, video) {
    var layer = $('[data-asi-chips]', closestSection(root)); if (!layer) return;
    var chips = $$(':scope > *', layer);
    var T = null;
    var x = new XMLHttpRequest(); x.open('GET', BASE + 'track.json'); x.onload = function () { try { T = JSON.parse(x.responseText); start(); } catch (e) {} }; x.send();
    function start() {
      var W, H, s, ox, oy, base = [];
      function measure() {
        W = root.clientWidth; H = root.clientHeight; s = Math.max(W / T.w, H / T.h); ox = (W - T.w * s) / 2; oy = (H - T.h * s) / 2;
        var rr = root.getBoundingClientRect(), z = zoomOf();   /* v1.15.1: rects are screen px, the rest layout px */
        base = chips.map(function (c) { c.style.transform = ''; var r = c.getBoundingClientRect(); return [((r.left - rr.left + r.width / 2) / z - ox) / s, ((r.top - rr.top + r.height) / z - oy) / s]; });
      }
      measure(); window.addEventListener('resize', measure);
      function mAt(t) { var f = Math.min(T.m.length - 1, Math.max(0, t * T.fps)), i = Math.floor(f), j = Math.min(T.m.length - 1, i + 1), a = f - i; return T.m[i].map(function (v, k) { return v + (T.m[j][k] - v) * a; }); }
      function render(t) {
        var m = mAt(t);
        chips.forEach(function (c, i) { var p = base[i]; var nx = m[0] * p[0] + m[1] * p[1] + m[2], ny = m[3] * p[0] + m[4] * p[1] + m[5]; c.style.transform = 'translate(' + ((nx - p[0]) * s).toFixed(1) + 'px,' + ((ny - p[1]) * s).toFixed(1) + 'px)'; });
      }
      if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) { (function step() { video.requestVideoFrameCallback(function (now, meta) { render(meta.mediaTime); step(); }); })(); }
      else (function loop() { render(video.currentTime); requestAnimationFrame(loop); })();
      /* readings drift a little around their printed value */
      chips.forEach(function (c) {
        var walker = document.createTreeWalker(c, NodeFilter.SHOW_TEXT, null, false), n, node = null;
        while ((n = walker.nextNode())) { if (/\d+\.\d+/.test(n.nodeValue)) { node = n; break; } }
        if (!node) return;
        var orig = node.nodeValue, m = orig.match(/\d+\.\d+/), basev = parseFloat(m[0]), dec = m[0].split('.')[1].length, v = basev;
        setInterval(function () { if (document.hidden) return; v = Math.min(basev * 1.03, Math.max(basev * 0.97, v + (Math.random() - 0.5) * basev * 0.012)); node.nodeValue = orig.replace(m[0], v.toFixed(dec)); }, 1500 + Math.random() * 900);
      });
    }
  }

  /* =====================================================================================================
     v1.1.0 modules (review round, Phase 2)
     ===================================================================================================== */
  var DESK = window.matchMedia ? window.matchMedia('(min-width: 992px)') : { matches: true };
  /* v1.15.0: a phone held sideways */
  var LAND = window.matchMedia ? window.matchMedia('(max-width: 991px) and (max-height: 500px) and (orientation: landscape)') : { matches: false };
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  /* The page is zoomed x1.333 at >=1920 (site head code). Layout px = screen px / zoom. */
  function zoomOf() { var z = parseFloat(getComputedStyle(document.documentElement).zoom); return z > 0 ? z : 1; }
  /* One rAF-throttled scroll/resize loop shared by every scrubbed module. */
  var frameFns = [], framePending = false;
  function onFrame(fn) {
    frameFns.push(fn);
    if (frameFns.length === 1) {
      var kick = function () { if (framePending) return; framePending = true; requestAnimationFrame(function () { framePending = false; frameFns.forEach(function (f) { try { f(); } catch (e) {} }); }); };
      window.addEventListener('scroll', kick, { passive: true });
      window.addEventListener('resize', kick);
      if (DESK.addEventListener) DESK.addEventListener('change', kick);
      setTimeout(kick, 60);
    }
  }

  /* v1.8.0: one eased window scroll at a time. A wheel, touch, key or mouse press by the reader cancels it. */
  var glide = null;
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function glideTo(y, done) {
    y = Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
    var from = window.scrollY, dist = y - from;
    if (glide) glide.stop();
    if (Math.abs(dist) < 2) { if (done) done(); return; }
    if (RM) { window.scrollTo(0, y); if (done) done(); return; }
    var dur = clamp(Math.abs(dist) * 0.9, 380, 900), t0 = 0, live = true;
    /* the site sets html { scroll-behavior: smooth }, which would smooth every step of the glide again */
    var html = document.documentElement, sb = html.style.scrollBehavior; html.style.scrollBehavior = 'auto';
    var stop = function () { live = false; glide = null; html.style.scrollBehavior = sb; ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (e) { window.removeEventListener(e, stop, true); }); };
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (e) { window.addEventListener(e, stop, { capture: true, passive: true }); });
    glide = { stop: stop, to: y };
    requestAnimationFrame(function step(ts) {
      if (!live) return; if (!t0) t0 = ts;
      var t = Math.min(1, (ts - t0) / dur);
      window.scrollTo(0, from + dist * easeInOut(t));
      if (t < 1) requestAnimationFrame(step); else { stop(); if (done) done(); }
    });
  }

  /* v1.8.0: same-page # links glide to their target and stop below the nav (16 px clear) */
  function anchors() {
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href*="#"]'); if (!a) return;
      var href = a.getAttribute('href'), i = href.indexOf('#'), id = href.slice(i + 1);
      /* v1.10.0: a link that changes the query (Contact careers cards: ?role=engineering#apply) must load, or the role is never read */
      if (!id || (i > 0 && a.pathname.replace(/\/$/, '') !== location.pathname.replace(/\/$/, ''))) return;
      /* ...and Webflow's own smooth-scroll would catch it as a same-page link, so keep it from Webflow and let the browser load it */
      if (i > 0 && a.search !== location.search) { e.stopPropagation(); return; }
      if (a.hostname && a.hostname !== location.hostname) return;
      var t = document.getElementById(id); if (!t || a.closest('.nav-mobile')) return;
      e.preventDefault(); e.stopPropagation();
      var nav = $('.nav'), nb = 0;
      if (nav && DESK.matches) { var nr = nav.getBoundingClientRect(); if (nr.bottom > 0 && getComputedStyle(nav).opacity !== '0') nb = nr.bottom; }
      glideTo(window.scrollY + t.getBoundingClientRect().top - (nb ? nb + 16 : 0), function () {
        if (history.replaceState) history.replaceState(null, '', '#' + id);
      });
    }, true);
    /* v1.10.0: arriving with a #hash (e.g. /contact?role=engineering#apply), land the target 16 px below the desktop nav */
    var land = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (land && land.getAttribute('data-asi-moved')) land = null;   /* #apply now opens the modal */
    if (land && DESK.matches) window.addEventListener('load', function () {
      /* Webflow scrolls to the hash itself on load and images keep settling, so re-check for 1.5 s; any reader input stops it */
      var quit = false, stop = function () { quit = true; };
      ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (e) { window.addEventListener(e, stop, { once: true, passive: true }); });
      [150, 450, 800, 1200, 1600].forEach(function (t) {
        setTimeout(function () {
          if (quit) return; var nav = $('.nav'); if (!nav) return;
          var nb = nav.getBoundingClientRect().bottom, top = land.getBoundingClientRect().top;
          if (nb > 0 && Math.abs(top - (nb + 16)) > 3) { var h = document.documentElement, sb = h.style.scrollBehavior; h.style.scrollBehavior = 'auto'; window.scrollTo(0, window.scrollY + top - nb - 16); h.style.scrollBehavior = sb; }
        }, t);
      });
    });
  }

  /* ---------- R-02: nav eases up and fades on scroll down, returns on any scroll up ---------- */
  function navAutoHide() {
    if (RM) return;
    var nav = $('.nav'); if (!nav) return;
    var lastY = window.scrollY, acc = 0, hidden = false;
    /* v1.6.0: an inline transition replaces the stylesheet's, so the v2 nav's narrowing has to be listed here too */
    nav.style.transition = 'transform .45s ' + EASE + ',opacity .35s ' + EASE +
      (nav.hasAttribute('data-asi-nav') ? ',max-width ' + NAV_MOVE + ',background-color .3s ' + EASE : '');
    function menuOpen() { return !!$('.nav-mobile.asi-open, .nav-dd-menu.asi-open', nav) || !!nav.querySelector(':focus'); }
    function set(h) {
      if (h === hidden) return; hidden = h;
      nav.style.transform = h ? 'translateY(calc(-100% - 28px))' : '';
      nav.style.opacity = h ? '0' : '';
      nav.style.pointerEvents = h ? 'none' : '';
    }
    var v2 = nav.hasAttribute('data-asi-nav');
    window.addEventListener('scroll', function () {
      var y = window.scrollY, d = y - lastY; lastY = y;
      /* v1.6.0: on desktop the v2 nav narrows instead of hiding (navPanels); phones still hide on scroll */
      if (y < 80 || menuOpen() || (v2 && DESK.matches) || nav.classList.contains('is-open')) { acc = 0; set(false); return; }
      if ((d > 0) !== (acc > 0)) acc = 0;
      acc += d;
      if (acc > 10) set(true); else if (acc < -6) set(false);
    }, { passive: true });
    nav.addEventListener('focusin', function () { set(false); });
  }

  /* ---------- R-31 / R-32 / R-35: list rows scale, fade and sharpen into place once, one after another ---------- */
  function cascades() {
    if (RM || !('IntersectionObserver' in window)) return;
    $$('[data-asi-cascade]').forEach(function (list) {
      var kids = $$(':scope > *', list); if (!kids.length) return;
      /* hide instantly (no transition, no stagger), then arm the staggered reveal */
      kids.forEach(function (k) { k.style.transition = 'none'; });
      list.classList.add('asi-cas-wait');
      void list.offsetHeight;
      kids.forEach(function (k, i) { k.style.transition = ''; k.style.transitionDelay = (i * 170) + 'ms'; });
      inView(list, function (on, e, io) {
        if (!on) return; io.disconnect();
        requestAnimationFrame(function () { list.classList.remove('asi-cas-wait'); });
        setTimeout(function () { kids.forEach(function (k) { k.style.transitionDelay = ''; k.style.transition = 'none'; }); }, 1000 + kids.length * 170);
      }, { threshold: 0.35 });
    });
  }

  /* ---------- R-14: Services cards start tucked beneath the card above, smaller and blurred, and grow,
     sharpen and settle as you scroll (scrubbed both ways). Below 992 px: a plain stacked list. ---------- */
  function parseRGBA(s) { var m = (s || '').match(/[\d.]+/g); if (!m) return null; return [+m[0], +m[1], +m[2], m.length > 3 ? +m[3] : 1]; }
  function solidBehind(el) {
    for (var a = el.parentElement; a; a = a.parentElement) { var c = parseRGBA(getComputedStyle(a).backgroundColor); if (c && c[3] > 0.99) return c; }
    return [255, 255, 255, 1];
  }
  function stacks() {
    if (RM) return;
    $$('[data-asi-stack]').forEach(function (list) {
      var cards = $$(':scope > *', list); if (cards.length < 2) return;
      if (getComputedStyle(list).position === 'static') list.style.position = 'relative';
      var own = parseRGBA(getComputedStyle(cards[0]).backgroundColor), under = solidBehind(list);
      var solid = own && own[3] < 1 ? 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(own[k] * own[3] + under[k] * (1 - own[3])); }).join(',') + ')' : '';
      function reset() { cards.forEach(function (c) { c.style.transform = ''; c.style.filter = ''; c.style.opacity = ''; c.style.zIndex = ''; c.style.backgroundColor = ''; }); }
      onFrame(function () {
        if (!DESK.matches) { reset(); return; }
        var lr = list.getBoundingClientRect(), z = list.offsetHeight ? lr.height / list.offsetHeight : 1, vh = window.innerHeight;
        cards.forEach(function (c, i) {
          c.style.zIndex = String(cards.length - i);
          if (solid) c.style.backgroundColor = solid;
          if (i === 0) return;
          var top = lr.top + c.offsetTop * z;                       /* layout position, ignores our own transform */
          var p = clamp((vh * 0.95 - top) / (vh * 0.45), 0, 1), e = 1 - Math.pow(1 - p, 2);
          c.style.transformOrigin = '50% 0';
          c.style.transform = 'translateY(' + (-(1 - e) * 150).toFixed(1) + 'px) scale(' + (0.86 + 0.14 * e).toFixed(4) + ')';
          c.style.filter = e > 0.995 ? '' : 'blur(' + ((1 - e) * 8).toFixed(2) + 'px)';
          c.style.opacity = (0.35 + 0.65 * e).toFixed(3);
        });
      });
    });
  }

  /* ---------- R-16: statement pins for about one viewport while each word goes from 50% to full strength ---------- */
  function readthroughs() {
    if (RM) return;
    $$('[data-asi-readthrough]').forEach(function (sec) {
      var p = $('p, h2, h3', sec); if (!p) return;
      var inner = p.parentNode;
      var text = p.textContent.replace(/\s+/g, ' ').trim();
      p.innerHTML = text.split(' ').map(function (w) { return '<span class="asi-rt">' + w + '</span>'; }).join(' ');
      var words = $$('.asi-rt', p), n = words.length, pinned = null;
      function layout() {
        var on = DESK.matches;
        if (on === pinned && !on) return;
        pinned = on;
        if (!on) {
          ['height', 'paddingTop', 'paddingBottom', 'overflow'].forEach(function (k) { sec.style[k] = ''; });
          ['position', 'top', 'height', 'display', 'flexDirection', 'justifyContent'].forEach(function (k) { inner.style[k] = ''; });
          words.forEach(function (w) { w.style.opacity = ''; });
          return;
        }
        var vh = window.innerHeight / zoomOf();
        sec.style.paddingTop = '0px'; sec.style.paddingBottom = '0px'; sec.style.overflow = 'clip';
        sec.style.height = Math.round(vh * 2) + 'px';
        inner.style.position = 'sticky'; inner.style.top = '0px'; inner.style.height = Math.round(vh) + 'px';
        inner.style.display = 'flex'; inner.style.flexDirection = 'column'; inner.style.justifyContent = 'center';
      }
      onFrame(function () {
        layout(); if (!DESK.matches) return;
        var r = sec.getBoundingClientRect(), total = r.height - window.innerHeight;
        var pr = total > 0 ? clamp(-r.top / total, 0, 1) : 0;
        words.forEach(function (w, i) { w.style.opacity = (0.5 + 0.5 * clamp(pr * (n + 2) - i, 0, 1)).toFixed(3); });
      });
    });
  }

  /* ---------- R-24: a Go Green line traces the existing rule as you scroll; markers turn green as it reaches them ---------- */
  function progressLines() {
    if (RM) return;
    $$('[data-asi-progress]').forEach(function (list) {
      var rule = $('[class*="-rule"]', list); if (!rule) return;
      var markers = $$('[class*="-marker"]', list);
      var fill = document.createElement('div'); fill.className = 'asi-progress-fill'; fill.setAttribute('aria-hidden', 'true');
      list.insertBefore(fill, rule.nextSibling);
      onFrame(function () {
        var on = DESK.matches && getComputedStyle(rule).display !== 'none';
        fill.style.display = on ? '' : 'none'; rule.style.opacity = on ? '0.5' : '';
        if (!on) { markers.forEach(function (m) { m.style.backgroundColor = ''; }); return; }
        var lr = list.getBoundingClientRect(), rr = rule.getBoundingClientRect(), z = list.offsetHeight ? lr.height / list.offsetHeight : 1;
        var head = clamp(window.innerHeight * 0.55 - rr.top, 0, rr.height);
        fill.style.left = ((rr.left - lr.left) / z).toFixed(1) + 'px'; fill.style.top = ((rr.top - lr.top) / z).toFixed(1) + 'px';
        fill.style.width = (rr.width / z).toFixed(1) + 'px'; fill.style.height = (head / z).toFixed(1) + 'px';
        markers.forEach(function (m) { var mr = m.getBoundingClientRect(); m.style.backgroundColor = rr.top + head >= mr.top + mr.height / 2 ? GREEN : ''; });
      });
    });
  }

  /* ---------- R-30: endless carousels. One copy of the cards sits on each side of the originals; when the track
     comes to rest past the middle set, it jumps by exactly one set, so the view never changes. ---------- */
  function loops() {
    /* v1.1.1 (Q6): every carousel with its own arrows loops, plus anything marked data-asi-loop. Arrows hidden in the
       Designer (e.g. Home careers, R-12) mean the row is swipe-only and does not loop. */
    $$('[data-asi-loop], [data-asi-carousel]').filter(function (track) {
      if (track.hasAttribute('data-asi-loop')) return true;
      var arrow = $('[data-asi-next], [data-asi-prev]', closestSection(track));
      return !!arrow && !arrow.closest('.u-hide');
    }).forEach(function (track) {
      var orig = $$(':scope > *', track).filter(function (el) { return getComputedStyle(el).display !== 'none'; }); if (orig.length < 2) return;   /* v1.3.0: hidden cards stay out */
      function clone(el) {
        var c = el.cloneNode(true);
        c.setAttribute('aria-hidden', 'true'); c.classList.add('asi-clone');
        [c].concat($$('*', c)).forEach(function (n) { n.classList.remove('asi-rv', 'asi-in'); n.removeAttribute('data-asi-video'); if (/^(A|BUTTON)$/.test(n.tagName)) n.setAttribute('tabindex', '-1'); });
        c.style.transitionDelay = '';
        return c;
      }
      /* Grid tracks (Partners, Contact at desktop) would wrap the copies onto new rows: lay them out as one row
         of columns the same width as the designed ones. */
      function lay() {   /* v1.15.0: also on resize; a tablet turned past 992 goes from a flex row to the grid */
      track.style.gridTemplateColumns = track.style.gridAutoFlow = track.style.gridAutoColumns = '';
      var gcs = getComputedStyle(track);
      if (gcs.display === 'grid' || gcs.display === 'inline-grid') {
        var n = gcs.gridTemplateColumns.split(' ').filter(Boolean).length || orig.length, gap = parseFloat(gcs.columnGap) || 0;
        track.style.gridTemplateColumns = 'none'; track.style.gridAutoFlow = 'column';
        track.style.gridAutoColumns = 'calc((100% - ' + ((n - 1) * gap) + 'px) / ' + n + ')';
      }
      }
      lay();
      var before = orig.map(clone), after = orig.map(clone);
      before.forEach(function (c) { track.insertBefore(c, orig[0]); });
      after.forEach(function (c) { track.appendChild(c); });
      function setW() { return orig[0].offsetLeft - before[0].offsetLeft; }
      function jump(d) {
        var snap = track.style.scrollSnapType, beh = track.style.scrollBehavior;
        track.style.scrollSnapType = 'none'; track.style.scrollBehavior = 'auto';
        track.scrollLeft += d;
        requestAnimationFrame(function () { track.style.scrollSnapType = snap; track.style.scrollBehavior = beh; });
      }
      function home() { var snap = track.style.scrollSnapType; track.style.scrollSnapType = 'none'; track.scrollLeft = setW(); requestAnimationFrame(function () { track.style.scrollSnapType = snap; }); }
      function wrap() {
        if (track.classList.contains('asi-drag')) return;
        var W = setW(), s = track.scrollLeft;
        if (W <= 0) return;
        if (s < W * 0.5) jump(W); else if (s >= W * 1.5) jump(-W);
      }
      home();
      window.addEventListener('load', home);
      window.addEventListener('resize', function () { lay(); var W = setW(); if (W <= 0) return; var s = track.scrollLeft % W; track.scrollLeft = W + s; });
      var t;
      track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(wrap, 160); }, { passive: true });
      if ('onscrollend' in window) track.addEventListener('scrollend', wrap);
    });
  }

  /* ---------- v1.13.0: Partners cards. While the row scrolls (phone/tablet) the card snapped at the gutter is .is-on;
     at the end of the row it is the last card. When all three fit (desktop) none is, so hover alone decides. ---------- */
  function partnerCards() {
    $$('.ptn-partners-track').forEach(function (track) {
      var cards = $$(':scope > .ptn-pcard', track); if (!cards.length) return;
      var raf = 0;
      function update() {
        raf = 0;
        var on = -1, max = track.scrollWidth - track.clientWidth;
        if (max > 2) {
          if (track.scrollLeft >= max - 2) on = cards.length - 1;
          else {
            var edge = track.getBoundingClientRect().left + (parseFloat(getComputedStyle(track).paddingLeft) || 0), best = 1e9;
            cards.forEach(function (c, i) { var d = Math.abs(c.getBoundingClientRect().left - edge); if (d < best) { best = d; on = i; } });
          }
        }
        cards.forEach(function (c, i) { c.classList.toggle('is-on', i === on); });
      }
      function later() { if (!raf) raf = requestAnimationFrame(update); }
      track.addEventListener('scroll', later, { passive: true });
      window.addEventListener('resize', later);
      window.addEventListener('load', later);
      update();
    });
  }

  /* ---------- R-34: KPI hero chips orbit the ASI mark slowly on a shared ellipse, staying upright ---------- */
  function orbits() {
    if (RM) return;
    $$('[data-asi-orbit]').forEach(function (layer) {
      var mark = $('[class*="mark"]', layer); if (!mark) return;
      var chips = $$(':scope > *', layer).filter(function (c) { return c !== mark; });
      var RX = 230, RY = 120, PERIOD = 70000;
      var cx, cy, base = [], t0 = null, visible = true, started = false;
      function measure() {
        cx = mark.offsetLeft + mark.offsetWidth / 2; cy = mark.offsetTop + mark.offsetHeight / 2;
        base = chips.map(function (c) { var bx = c.offsetLeft + c.offsetWidth / 2, by = c.offsetTop + c.offsetHeight / 2; return { x: bx, y: by, a: Math.atan2((by - cy) / RY, (bx - cx) / RX) }; });
      }
      function frame(now) {
        if (!visible || document.hidden || getComputedStyle(layer).display === 'none') { t0 = null; requestAnimationFrame(frame); return; }
        if (t0 === null) t0 = now - (frame.elapsed || 0);
        var el = now - t0; frame.elapsed = el;
        var ease = clamp(el / 2200, 0, 1); ease = ease * ease * (3 - 2 * ease);       /* glide from the drawn spots onto the orbit */
        var ang = (el / PERIOD) * Math.PI * 2;
        chips.forEach(function (c, i) {
          var b = base[i], tx = cx + RX * Math.cos(b.a + ang) - b.x, ty = cy + RY * Math.sin(b.a + ang) - b.y;
          c.style.transform = 'translate(' + (tx * ease).toFixed(2) + 'px,' + (ty * ease).toFixed(2) + 'px)';
        });
        requestAnimationFrame(frame);
      }
      inView(layer, function (on) { visible = on; }, { threshold: 0 });
      /* wait for the hero load-in (which also animates transform) to finish */
      setTimeout(function () {
        if (started) return; started = true;
        chips.forEach(function (c) { c.style.transition = 'none'; });
        measure(); window.addEventListener('resize', measure);
        requestAnimationFrame(frame);
      }, 1800);
    });
  }

  /* ---------- R-41: Partners diagram. Dashed lines flow toward the ASI node; readings drift within a few percent ---------- */
  function diagrams() {
    if (RM) return;
    var NS = 'http://www.w3.org/2000/svg';
    $$('[data-asi-diagram]').forEach(function (d) {
      var img = $('img[class*="lines"]', d), node = $('[class*="node"]', d);
      if (img && node && window.fetch) {
        fetch(img.src, { mode: 'cors' }).then(function (r) { return r.text(); }).then(function (txt) {
          var holder = document.createElement('div'); holder.innerHTML = txt;
          var svg = holder.querySelector('svg'); if (!svg) return;
          svg.setAttribute('class', img.className); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
          img.parentNode.replaceChild(svg, img);
          var vb = svg.viewBox.baseVal, sr = svg.getBoundingClientRect(), nr = node.getBoundingClientRect();
          if (!sr.width) return;
          var c = { x: vb.x + (nr.left + nr.width / 2 - sr.left) / sr.width * vb.width, y: vb.y + (nr.top + nr.height / 2 - sr.top) / sr.height * vb.height };
          $$('path', svg).forEach(function (p) {
            var pts = (p.getAttribute('d').match(/M\s*-?[\d.]+[ ,]+-?[\d.]+/g) || []).map(function (s) { return s.replace(/^M\s*/, '').split(/[ ,]+/).map(Number); });
            if (pts.length < 2) return;
            var a = pts[0], b = pts[1], best = -1, i, j;
            for (i = 0; i < pts.length; i++) for (j = i + 1; j < pts.length; j++) { var dd = Math.pow(pts[i][0] - pts[j][0], 2) + Math.pow(pts[i][1] - pts[j][1], 2); if (dd > best) { best = dd; a = pts[i]; b = pts[j]; } }
            var m = svg.getScreenCTM().inverse().multiply(p.getScreenCTM());
            function tf(q) { var pt = svg.createSVGPoint(); pt.x = q[0]; pt.y = q[1]; return pt.matrixTransform(m); }
            var A = tf(a), B = tf(b);
            if (Math.hypot(A.x - c.x, A.y - c.y) < Math.hypot(B.x - c.x, B.y - c.y)) { var tmp = A; A = B; B = tmp; }   /* far end -> ASI */
            var line = document.createElementNS(NS, 'line');
            line.setAttribute('x1', A.x.toFixed(2)); line.setAttribute('y1', A.y.toFixed(2)); line.setAttribute('x2', B.x.toFixed(2)); line.setAttribute('y2', B.y.toFixed(2));
            line.setAttribute('stroke', p.getAttribute('stroke') || GREEN); line.setAttribute('stroke-width', '1'); line.setAttribute('class', 'asi-flow');
            svg.appendChild(line); p.style.display = 'none';
          });
        }).catch(function () {});
      }
      /* readings drift: every number in the chips except the "Illustrative data" tag */
      $$('p', d).forEach(function (el) {
        if (/illustrative/i.test(el.className + el.textContent)) return;
        var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false), nd, tn = null;
        while ((nd = walker.nextNode())) { if (/\d/.test(nd.nodeValue)) { tn = nd; break; } }
        if (!tn) return;
        var orig = tn.nodeValue, mm = orig.match(/\d+(\.\d+)?/); if (!mm) return;
        var bv = parseFloat(mm[0]), dec = mm[1] ? mm[1].length - 1 : 0, v = bv, lo = bv * 0.95, hi = bv * 1.05;
        if (dec === 0 && hi - lo < 2) { lo = Math.max(0, bv - 1); hi = bv + 1; }
        setInterval(function () { if (document.hidden) return; v = clamp(v + (Math.random() - 0.5) * (hi - lo) * 0.35, lo, hi); tn.nodeValue = orig.replace(mm[0], dec ? v.toFixed(dec) : String(Math.round(v))); }, 1700 + Math.random() * 1000);
      });
    });
  }


  /* ---------- R-28: a pinned, scroll-scrubbed frame sequence (v1.3.0) ----------
     data-asi-sequence="<frame url with {n}>|<count>[|<pad>]" on a section. At 992 px and up the section pins for
     three viewports while the frames play on a canvas; elements marked data-asi-seq-card="<from>-<to>|left|right"
     fade in over their frame range on that side, and [data-asi-seq-tick="<frame>"] rows tick at their frame.
     Everything else in the section except its head is set aside while pinned. Phones and reduced motion keep the
     section as designed. */
  function sequences() {
    if (RM) return;
    $$('[data-asi-sequence]').forEach(function (sec) {
      var cfg = sec.getAttribute('data-asi-sequence').split('|'), tpl = cfg[0], count = parseInt(cfg[1], 10) || 0, pad = parseInt(cfg[2], 10) || 4;
      if (!tpl || !count) return;
      var head = sec.firstElementChild, stage = null, canvas, ctx, frames = [], loaded = 0, cur = -1, built = false, on = null;
      var cards = $$('[data-asi-seq-card]', sec).map(function (el) {
        var a = el.getAttribute('data-asi-seq-card').split('|'), r = a[0].split('-');
        return { el: el, from: +r[0], to: +r[1], side: a[1] || 'right', home: el.parentNode, next: el.nextSibling };
      });
      var ticks = $$('[data-asi-seq-tick]', sec).map(function (el) { return { el: el, at: +el.getAttribute('data-asi-seq-tick') }; });
      function url(n) { var s = String(n); while (s.length < pad) s = '0' + s; return tpl.replace('{n}', s); }
      function load() {
        for (var i = 0; i < count; i++) (function (i) {
          var im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async';
          im.onload = function () { frames[i] = im; boxes[i] = boxOf(im); loaded++; if (i === cur || cur < 0) draw(cur < 0 ? 0 : cur, true); };
          im.src = url(i);
        })(i);
      }
      function build() {
        built = true;
        stage = document.createElement('div'); stage.className = 'asi-seq-stage';
        stage.style.cssText = 'position:sticky;top:0;width:100%;overflow:hidden';
        canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
        canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
        stage.appendChild(canvas); ctx = canvas.getContext('2d');
        sec.insertBefore(stage, head ? head.nextSibling : sec.firstChild);
        load();
      }
      function draw(f, force) {
        if (f === cur && !force) return;
        var im = frames[f];
        if (!im) { for (var d = 1; d < count && !im; d++) im = frames[f - d] || frames[f + d]; }
        cur = f; if (!im) return;
        var W = canvas.width, H = canvas.height, s = Math.min(W / im.naturalWidth, H / im.naturalHeight);
        var w = im.naturalWidth * s, h = im.naturalHeight * s, x = (W - w) / 2, y = (H - h) / 2;
        if (on !== 'desk') {
          /* phones (v1.7.1, Ben: "keep the E-House in the centre on mobile and make it a bit bigger"): the camera
             follows the container. Each frame's box (container, cables, cabinet) is measured as it loads; its centre,
             smoothed over neighbouring frames, lands in the middle of the room between the nav and the card. One
             steady scale for the whole sequence: the widest box fills 88% of the screen, capped to fit that room. */
          var dpr = W / (canvas.clientWidth || W), top = 76 * dpr, bot = H - (cardH + 32) * dpr, room = W;
          if (on === 'land') { top = 12 * dpr; bot = H - 12 * dpr; room = W - (cardW + 16) * dpr; }   /* v1.15.0: card beside it */
          var c = centreAt(f), ext = extent();
          s = Math.min(room * 0.88 / (ext[0] * im.naturalWidth), Math.max(1, bot - top) * 0.9 / (ext[1] * im.naturalHeight));
          w = im.naturalWidth * s; h = im.naturalHeight * s;
          x = room / 2 - c[0] * w; y = (top + bot) / 2 - c[1] * h;
        }
        if (!bg) bg = sampleBg(im);
        ctx.fillStyle = 'rgb(' + bg + ')'; ctx.fillRect(0, 0, W, H);
        ctx.drawImage(im, x, y, w, h);
        /* The renders clip the container's shadow at the frame's side edges: fade both sides into the frame's own
           background so the shadow dissolves instead of stopping in a hard line (5% of the frame width keeps clear of
           the container, which never comes closer than ~6%). */
        var fw = w * 0.05;
        [[x, x + fw], [x + w, x + w - fw]].forEach(function (e) {
          var g = ctx.createLinearGradient(e[0], 0, e[1], 0);
          g.addColorStop(0, 'rgba(' + bg + ',1)'); g.addColorStop(0.3, 'rgba(' + bg + ',.72)');
          g.addColorStop(0.6, 'rgba(' + bg + ',.3)'); g.addColorStop(1, 'rgba(' + bg + ',0)');
          ctx.fillStyle = g; ctx.fillRect(Math.min(e[0], e[1]) - 1, y, fw + 2, h);
        });
      }
      /* v1.7.1: where the container is in each frame, as fractions [x0, x1, y0, y1], from its dark pixels on a
         320x180 copy (the shadow and the pale floor are lighter and left out) */
      var boxes = [], probe = null;
      function boxOf(im) {
        try {
          if (!probe) { probe = document.createElement('canvas'); probe.width = 320; probe.height = 180; }
          var g = probe.getContext('2d'); g.drawImage(im, 0, 0, 320, 180);
          var d = g.getImageData(0, 0, 320, 180).data, cx = [], cy = [], x, y, x0 = 320, x1 = -1, y0 = 180, y1 = -1;
          for (x = 0; x < 320; x++) cx[x] = 0; for (y = 0; y < 180; y++) cy[y] = 0;
          for (y = 0; y < 180; y++) for (x = 0; x < 320; x++) { var k = (y * 320 + x) * 4; if (d[k] * 0.3 + d[k + 1] * 0.59 + d[k + 2] * 0.11 < 110) { cx[x]++; cy[y]++; } }
          for (x = 0; x < 320; x++) if (cx[x] >= 2) { if (x < x0) x0 = x; x1 = x; }
          for (y = 0; y < 180; y++) if (cy[y] >= 2) { if (y < y0) y0 = y; y1 = y; }
          return x1 < 0 ? null : [x0 / 320, (x1 + 1) / 320, y0 / 180, (y1 + 1) / 180];
        } catch (e) { return null; }
      }
      /* the box centre around frame f, averaged over 11 frames so the camera glides rather than jumps */
      function centreAt(f) {
        var sx = 0, sy = 0, n = 0;
        for (var j = f - 5; j <= f + 5; j++) { var b = boxes[j]; if (b) { sx += (b[0] + b[1]) / 2; sy += (b[2] + b[3]) / 2; n++; } }
        return n ? [sx / n, sy / n] : [0.5, 0.56];
      }
      /* the largest box over the sequence (defaults to the measured 0.57 x 0.59 of the frame until all have loaded) */
      var big = null;
      function extent() {
        if (big) return big;
        var mw = 0.57, mh = 0.59, all = loaded >= count;
        if (all) { mw = 0; mh = 0; boxes.forEach(function (b) { if (b) { mw = Math.max(mw, b[1] - b[0]); mh = Math.max(mh, b[3] - b[2]); } }); if (mw && mh) big = [mw, mh]; else { mw = 0.57; mh = 0.59; } }
        return big || [mw, mh];
      }
      var bg = null;
      function sampleBg(im) {
        try {
          var c = document.createElement('canvas'); c.width = c.height = 4;
          var g = c.getContext('2d'); g.drawImage(im, 0, 0, 8, 8, 0, 0, 4, 4);
          var d = g.getImageData(0, 0, 1, 1).data; return d[0] + ',' + d[1] + ',' + d[2];
        } catch (e) { return '245,243,241'; }
      }
      var cardH = 0, cardW = 0, lastW = 0;
      /* 'desk' (992+): cards beside the scene, middle of the screen. 'mob' (v1.7.0, Ben: "mobile needs the scrolling
         animation with the cards fixed at the bottom and changing"): the same pinned, scrubbed scene, cards held at
         the bottom of the screen and cross-faded as their frame ranges pass. */
      function layout() {
        var want = DESK.matches ? 'desk' : LAND.matches ? 'land' : 'mob';
        if (want === on) return;
        on = want; lastW = 0;
        if (!built) build();
        var rest = $$(':scope > *', sec).filter(function (el) { return el !== head && el !== stage; });
        stage.style.display = ''; sec.classList.add('asi-seq-on');
        rest.forEach(function (el) { el.style.display = 'none'; });
        cards.forEach(function (c) {
          stage.appendChild(c.el);
          c.el.style.cssText = on === 'desk'
            ? 'position:absolute;top:50%;' + (c.side === 'left' ? 'left' : 'right') + ':max(20px,calc(50% - 680px));transform:translateY(-50%);max-width:min(420px,32vw);opacity:0;transition:opacity .45s, transform .45s;pointer-events:none;z-index:1'
            : on === 'land' ? 'position:absolute;top:50%;right:16px;transform:translateY(-50%);width:min(46vw,400px);max-width:none;max-height:calc(100% - 16px);margin:0;opacity:0;transition:opacity .4s, transform .4s;pointer-events:none;z-index:1'
            : 'position:absolute;left:16px;right:16px;top:auto;bottom:calc(16px + env(safe-area-inset-bottom, 0px));width:auto;max-width:none;margin:0;transform:translateY(16px);opacity:0;transition:opacity .4s, transform .4s;pointer-events:none;z-index:1';
        });
      }
      function size() {
        if (!on) return;
        var dpr = Math.min(2, window.devicePixelRatio || 1), mob = on !== 'desk';
        /* phones: the stage is the smallest visible viewport, so a card is never behind the browser's toolbar, and
           the section is only re-measured when the width changes (the toolbar collapsing must not jump the page) */
        if (mob) {
          if (stage.clientWidth === lastW && canvas.width) return;
          lastW = stage.clientWidth;
          stage.style.height = (window.CSS && CSS.supports && CSS.supports('height', '100svh')) ? '100svh' : window.innerHeight + 'px';
          cardH = 0; cardW = 0; cards.forEach(function (c) { cardH = Math.max(cardH, c.el.offsetHeight); cardW = Math.max(cardW, c.el.offsetWidth); });
        } else stage.style.height = Math.round(window.innerHeight / zoomOf()) + 'px';
        var vh = stage.clientHeight;
        sec.style.overflow = 'clip'; sec.style.paddingBottom = '0px';
        sec.style.height = Math.round((head ? head.offsetHeight : 0) + vh * 4) + 'px';
        var cw = Math.round(stage.clientWidth * dpr), ch = Math.round(vh * dpr);
        if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; draw(Math.max(0, cur), true); }
      }
      window.addEventListener('resize', function () { size(); });
      onFrame(function () {
        layout(); if (!on) return; size();
        var r = stage.parentNode.getBoundingClientRect(), top = (head ? head.offsetHeight : 0) * zoomOf();
        var total = r.height - top - window.innerHeight;
        var pr = total > 0 ? clamp((-r.top - top) / total, 0, 1) : 0;
        var f = Math.min(count - 1, Math.round(pr * (count - 1)));
        draw(f);
        var dk = on !== 'mob';
        cards.forEach(function (c) { var vis = f >= c.from && f <= c.to; c.el.style.opacity = vis ? '1' : '0'; c.el.style.pointerEvents = vis ? 'auto' : 'none'; c.el.style.transform = 'translateY(' + (dk ? (vis ? '-50%' : 'calc(-50% + 16px)') : (vis ? '0' : '16px')) + ')'; });
        ticks.forEach(function (t) { t.el.classList.toggle('asi-ticked', f >= t.at); });
      });
      /* v1.8.0: settle on a rest point. Rest points: frame 0, the middle of each card's range (the last frame for a card that runs to the end). When
         the reader stops scrolling (160 ms quiet, finger lifted) part-way between two, glide to the next one in the
         direction they were going. Not while a glide runs, not outside the pinned stretch. */
      var rests = [0].concat(cards.map(function (c) { return c.to >= count - 2 ? count - 1 : Math.round((c.from + c.to) / 2); }), [count - 1])
        .sort(function (a, b) { return a - b; }).filter(function (v, i, a) { return !i || v !== a[i - 1]; });
      var dir = 1, lastY = window.scrollY, idle = 0, touching = false;
      function geom() {
        var r = stage.parentNode.getBoundingClientRect(), top = (head ? head.offsetHeight : 0) * zoomOf();
        return { r: r, top: top, total: r.height - top - window.innerHeight };
      }
      function settle() {
        if (!on || glide || touching) return;
        var g = geom(); if (g.total <= 0) return;
        var raw = (-g.r.top - g.top) / g.total; if (raw <= 0.002 || raw >= 0.998) return;
        var fr = raw * (count - 1), target = null;
        for (var i = 0; i < rests.length; i++) if (Math.abs(rests[i] - fr) < 1.5) return;   /* already resting */
        if (dir > 0) { for (i = 0; i < rests.length; i++) if (rests[i] > fr) { target = rests[i]; break; } }
        else { for (i = rests.length - 1; i >= 0; i--) if (rests[i] < fr) { target = rests[i]; break; } }
        if (target === null) return;
        glideTo(window.scrollY + (target / (count - 1) - raw) * g.total);
      }
      window.addEventListener('scroll', function () {
        var y = window.scrollY;
        if (!glide && y !== lastY) dir = y > lastY ? 1 : -1;
        lastY = y; clearTimeout(idle); if (!glide) idle = setTimeout(settle, 160);
      }, { passive: true });
      window.addEventListener('touchstart', function () { touching = true; clearTimeout(idle); }, { passive: true });
      window.addEventListener('touchend', function () { touching = false; clearTimeout(idle); idle = setTimeout(settle, 220); }, { passive: true });
    });
  }

  /* ---------- v1.16.0: live KPI dashboards ----------
     [data-asi-kpi="full|tph|tons|dumps|speed|home|week"] holds a still of the finished view. asi-kpi.js rides the same
     commit as this file (see selfBase) and is fetched only when a page has a mount. It draws each view in place of its
     still and plays it once in view; a mount inside a [data-asi-pane] replays whenever wireSet shows that pane (the pane
     loses asi-pane-off). Reduced motion is handled in asi-kpi.js: the finished view, nothing moves. */
  function kpiDashboards() {
    kpiCaptions();
    var mounts = $$('[data-asi-kpi]');
    if (!mounts.length) return;
    function wire() {
      var K = window.ASIKPI; if (!K) return;
      mounts.forEach(function (m) {
        var c = K.mount(m); if (!c) return;
        var pane = m.closest('[data-asi-pane]'); if (!pane || !('MutationObserver' in window)) return;
        var off = pane.classList.contains('asi-pane-off') || pane.classList.contains('u-hide');
        new MutationObserver(function () {
          var now = pane.classList.contains('asi-pane-off') || pane.classList.contains('u-hide');
          if (off && !now) c.replay();
          off = now;
        }).observe(pane, { attributes: true, attributeFilter: ['class'] });
      });
    }
    if (window.ASIKPI) { wire(); return; }
    if (!BASE) return;
    var sc = document.createElement('script');
    sc.src = BASE + 'asi-kpi.js'; sc.async = true;
    sc.onload = safe('kpiDashboards', wire);
    (document.head || document.documentElement).appendChild(sc);
  }
  /* One caption per tab: [data-asi-caption] lines (in pane order) share one grid cell in the Designer, so the
     block is as tall as the longest line and nothing shifts. All but the first carry kpi-cap-off (hidden, keeps
     its space), which is what a visitor without script sees. The line whose index matches the shown pane loses
     kpi-cap-off; it follows wireSet through the panes' classes, so clicks, keys and auto-advance all move it. */
  function kpiCaptions() {
    var caps = $$('[data-asi-caption]'); if (!caps.length) return;
    var sec = closestSection(caps[0]), panes = $$('[data-asi-pane]', sec);
    if (panes.length !== caps.length) return;
    function sync() {
      var on = -1;
      panes.forEach(function (p, k) { if (on < 0 && !p.classList.contains('asi-pane-off') && !p.classList.contains('u-hide')) on = k; });
      if (on < 0) return;
      caps.forEach(function (c, k) { c.classList.toggle('kpi-cap-off', k !== on); c.setAttribute('aria-hidden', k === on ? 'false' : 'true'); });
    }
    sync();
    if (!('MutationObserver' in window)) return;
    var mo = new MutationObserver(sync);
    panes.forEach(function (p) { mo.observe(p, { attributes: true, attributeFilter: ['class'] }); });
  }

  onReady(boot);
})();
