// The portfolio shows two groups, chosen by the owner on 2026-12-02. Every other film stays in git history
// and on disk under public/assets/reels/, but is no longer listed. Counts reviewed 2026-12-02.
type Entry = [id: string, title: string, category: string, subject: string, views?: string];
export const films: Entry[] = [
  // Scripted UGC: product videos made for brands, in the owner's order.
  ["7711837652395265310","Ring unboxing","Scripted UGC","SHE·SAID·YES","568"],
  ["7666254858558721310","Target skincare find","Scripted UGC","VT Cosmetics","3K"],
  ["7670998956960206110","Curls with the Curl Pro Plus","Scripted UGC","TYMO","3.3K"],
  ["7685120957832383775","Lip stain in natural light","Scripted UGC","FEEV × Kglowing","4K"],
  ["7653295029011713310","Scalp ampoule routine","Scripted UGC","LILYEVE × Kglowing","3.8K"],
  ["7665137085262630175","Sunscreen favorite","Scripted UGC","d’Alba","3.2K"],
  ["7645151766585085214","ACV detox jelly","Scripted UGC","FOODOLOGY","3.8K"],
  ["7664339450138316062","Makeup skin prep","Scripted UGC","d’Alba","3.6K"],
  ["7679124490898443551","Glossy lip look","Scripted UGC","Maybelline NY","2.7K"],
  // Creative and Playful: her own copper-hair and beauty content, in the owner's order.
  ["7671869680193260831","Copper shade reveal","Playful","L’Oréal HiColor","395K"],
  ["DfnXlZwy4Xt","Answering copper-hair questions","Playful","Hair color","956"],
  ["7605749663156768030","Copper","Playful","L’Oréal HiColor","300.4K"],
  ["7684784249324440863","Tono cobrizo","Playful","Hair color","24.6K"],
  ["7699724134716181791","Everyday makeup routine","Playful","Beauty","1.2K"],
  ["7609137566004120863","Copper hairstyle tutorial","Playful","Beauty","150.3K"],
];
