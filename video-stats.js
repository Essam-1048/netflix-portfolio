/* =====================================================================
   Video performance numbers shown in the pop-up beside each video.

   HOW TO UPDATE: change the numbers below and save. Use plain numbers
   (12500, not "12.5K"). A platform can be one post { ... } or a list of
   posts [ { ... }, { ... } ] when the same video went out on more than
   one account; the card adds them together. Leave a platform out if the
   video wasn't posted there.
   Engagement rate is calculated automatically: (likes + comments) / views.

   Collected from the public TikTok / Instagram pages on 30 Nov 2026.
   Counts TikTok/Instagram show rounded (e.g. "196K") are entered rounded.
   ===================================================================== */

window.STATS_UPDATED = '30 Nov 2026';

window.STATS_ACCOUNTS = {
  own:    { label: 'Essam Suliman · Interview Series' },
  client: { label: 'Client · Alchemist Miners' }
};

const TT = id => 'https://www.tiktok.com/@essamsuliman02/video/' + id;
const IG = code => 'https://www.instagram.com/reel/' + code + '/';
const TT_AM = id => 'https://www.tiktok.com/@alchemist_miners/video/' + id;
const TT_DN = id => 'https://www.tiktok.com/@dannish0519/video/' + id;

window.VIDEO_STATS = {

  /* ---------- Top videos (your own accounts) ---------- */
  'top-videos/alchemist-ceo.mp4': {
    title: 'CEO & Co-Founder, Alchemist Miners', account: 'own',
    tiktok:    { url: TT('7675912963093581076'), views: 196000, likes: 4843, comments: 65 },
    instagram: { url: IG('DcP2tQSE028'), views: 11700, likes: 215, comments: 23 }
  },
  'top-videos/captain-fareh.mp4': {
    title: "Dato' Captain Fareh Mazputra, AirAsia", account: 'own',
    tiktok:    { url: TT('7666672996987325704'), views: 193300, likes: 4759, comments: 71 },
    instagram: { url: IG('DbPiRJ_ET7l'), views: 177000, likes: 2646, comments: 15 }
  },
  'top-videos/project-manager.mp4': {
    title: 'Project Manager', account: 'own',
    tiktok:    { url: TT('7663328776717192456'), views: 157500, likes: 5290, comments: 48 },
    instagram: { url: IG('Da4VbMYkxdr'), views: 2380, likes: 28, comments: 0 }
  },
  'top-videos/petroleum-executive.mp4': {
    title: 'Petroleum Executive', account: 'own',
    tiktok:    { url: TT('7675088852133924117'), views: 111300, likes: 1574, comments: 57 },
    instagram: { url: IG('DcKtJ6Rk22H'), views: 23400, likes: 196, comments: 6 }
  },
  'top-videos/house-officer.mp4': {
    title: 'House Officer (Doctor)', account: 'own',
    tiktok:    { url: TT('7664070311847005447'), views: 64700, likes: 2002, comments: 50 },
    instagram: { url: IG('Da9e90mkYvk'), views: 2226, likes: 41, comments: 0 }
  },
  'top-videos/content-creators.mp4': {
    title: 'Content Creators: Rose Nicotine & Kamilz', account: 'own',
    tiktok:    { url: TT('7674290475519593749'), views: 61100, likes: 1147, comments: 9 },
    instagram: { url: IG('DcFjkE6k1dP'), views: 2404, likes: 48, comments: 4 }
  },

  /* ---------- Earlier interviews (your own accounts) ---------- */
  'street-interviews/Intro.mp4': {
    title: 'Series Intro', account: 'own'
  },
  'street-interviews/total-quality-manager.mp4': {
    title: 'Total Quality Manager', account: 'own',
    tiktok:    { url: TT('7649584210981735701'), views: 1056, likes: 33, comments: 2 },
    instagram: { url: IG('DZwNcELhvz5'), views: 895, likes: 22, comments: 0 }
  },
  'street-interviews/hr-employee-services.mp4': {
    title: 'HR Employee Services', account: 'own',
    tiktok:    { url: TT('7649256789917076744'), views: 1148, likes: 42, comments: 0 }
  },
  'street-interviews/maybank-employee.mp4': {
    title: 'Maybank Management Trainee', account: 'own',
    tiktok:    { url: TT('7648878614087240980'), views: 2078, likes: 75, comments: 0 }
  },
  'street-interviews/mskazakhstan-interview.mp4': {
    title: 'Mrs Kazakhstan', account: 'own',
    tiktok:    { url: TT('7662249327435304210'), views: 2058, likes: 54, comments: 0 },
    instagram: { url: IG('DawuP6QB50W'), views: 1924, likes: 39, comments: 0 }
  },
  'street-interviews/mechanical-engineer.mp4': {
    title: 'Mechanical Engineer', account: 'own',
    tiktok:    { url: TT('7649586309719182613'), views: 3376, likes: 83, comments: 1 },
    instagram: { url: IG('DZtoqydBinV'), views: 2292, likes: 41, comments: 0 }
  },
  'street-interviews/Head of Recruitment.mp4': {
    title: 'Head of Recruitment', account: 'own',
    tiktok:    { url: TT('7649583858790272277'), views: 978, likes: 29, comments: 0 },
    instagram: { url: IG('DZeRRtmvN-C'), views: 586, likes: 23, comments: 0 }
  },
  'street-interviews/Max_concreter_v02.mp4': {
    title: 'Concreter', account: 'own',
    tiktok:    { url: TT('7644094749208481044'), views: 1028, likes: 43, comments: 4 }
  },
  'street-interviews/Photography.mp4': {
    title: 'Photographer', account: 'own',
    tiktok:    { url: TT('7649585138027793685'), views: 939, likes: 24, comments: 0 },
    instagram: { url: IG('DZofFjmB33c'), views: 597, likes: 22, comments: 0 }
  },
  'street-interviews/Japanese-chef.mp4': {
    title: 'Japanese Chef', account: 'own',
    tiktok:    { url: TT('7644094535915621652'), views: 1139, likes: 48, comments: 1 }
  },
  'street-interviews/Ali-Student.mp4': {
    title: 'Student', account: 'own'
  },

  /* ---------- Client Work · Alchemist Miners ---------- */
  'client-work/question-7.mp4': {
    title: 'Do we need cashflow to sustain mining operations?', account: 'client'
  },
  'client-work/question-8.mp4': {
    title: 'How long does it take to get your ROI?', account: 'client'
  },
  'client-work/video-9.mp4': {
    title: 'Bitaxe Gamma: mine Bitcoin from home', account: 'client',
    tiktok: [
      { account: '@alchemist_miners', url: TT_AM('7703602027825270023'), views: 1586, likes: 75, comments: 2 },
      { account: '@dannish0519', url: TT_DN('7703601503797267718'), views: 109000, likes: 3343, comments: 98 }
    ],
    instagram: { url: IG('DfPpf3OBiY-'), views: 29400, likes: 642, comments: 2 }
  },
  'client-work/question-4.mp4': {
    title: 'Is crypto mining still profitable?', account: 'client',
    tiktok: [
      { account: '@alchemist_miners', url: TT_AM('7695730855481789714'), views: 653, likes: 21, comments: 0 },
      { account: '@dannish0519', url: TT_DN('7695730959890517255'), views: 1612, likes: 31, comments: 3 }
    ],
    instagram: { url: IG('DeZBW67B_Dv'), views: 1543, likes: 23, comments: 1 }
  },
  'client-work/question-5.mp4': {
    title: 'Can I sell my mined bitcoin every month to pay my bills?', account: 'client',
    tiktok:    { account: '@alchemist_miners', url: TT_AM('7709856487186779410'), views: 376, likes: 13, comments: 0 },
    instagram: { url: IG('Df7CObDqqU-'), views: 1499, likes: 18, comments: 0 }
  },
  'client-work/question-6.mp4': {
    title: 'Is Bitcoin mining just a gamble?', account: 'client',
    tiktok:    { account: '@alchemist_miners', url: TT_AM('7697262637414927634'), views: 570, likes: 14, comments: 0 },
    instagram: { url: IG('DejoI4QBReu'), views: 1485, likes: 22, comments: 1 }
  },
  'client-work/video-1.mp4': {
    title: '210 hydro miners: Antspace container tour', account: 'client',
    tiktok:    { account: '@dannish0519', url: TT_DN('7712724681886846226'), views: 39600, likes: 1692, comments: 83 },
    instagram: { url: IG('DgO4iuHKJLr'), views: 29300, likes: 490, comments: 10 }
  },
  'client-work/video-2.mp4': {
    title: 'Inside an air-cooled mining container', account: 'client'
  }
};
