import type { Card } from '../types'

export const TRENDING_CARDS: Card[] = [
  { id:'wemby-prizm-psa10', player:'Victor Wembanyama', year:'2023-24', brand:'Panini', set:'Prizm Rookie PSA 10', sport:'basketball', tier:'monster', estimatedValue:850, trending:true },
  { id:'wemby-prizm-silver', player:'Victor Wembanyama', year:'2023-24', brand:'Panini', set:'Prizm Silver', sport:'basketball', tier:'strong', estimatedValue:220, trending:true },
  { id:'clark-prizm-psa10', player:'Caitlin Clark', year:'2024', brand:'Panini', set:'Prizm WNBA Rookie PSA 10', sport:'basketball', tier:'monster', estimatedValue:680, trending:true },
  { id:'clark-prizm-silver', player:'Caitlin Clark', year:'2024', brand:'Panini', set:'Prizm WNBA Silver', sport:'basketball', tier:'strong', estimatedValue:185, trending:true },
  { id:'caleb-auto-psa10', player:'Caleb Williams', year:'2024', brand:'Panini', set:'Prizm Rookie Auto PSA 10', sport:'football', tier:'monster', estimatedValue:1200, trending:true },
  { id:'caleb-prizm', player:'Caleb Williams', year:'2024', brand:'Panini', set:'Prizm Rookie', sport:'football', tier:'strong', estimatedValue:120, trending:true },
  { id:'daniels-auto-psa10', player:'Jayden Daniels', year:'2024', brand:'Panini', set:'Prizm Rookie Auto PSA 10', sport:'football', tier:'monster', estimatedValue:850, trending:true },
  { id:'daniels-prizm', player:'Jayden Daniels', year:'2024', brand:'Panini', set:'Prizm Rookie', sport:'football', tier:'strong', estimatedValue:95, trending:true },
  { id:'skenes-auto-psa10', player:'Paul Skenes', year:'2024', brand:'Topps', set:'Chrome Rookie Auto PSA 10', sport:'baseball', tier:'monster', estimatedValue:2200, trending:true },
  { id:'skenes-chrome-psa10', player:'Paul Skenes', year:'2024', brand:'Topps', set:'Chrome Rookie PSA 10', sport:'baseball', tier:'monster', estimatedValue:680, trending:true },
  { id:'merrill-chrome', player:'Jackson Merrill', year:'2024', brand:'Topps', set:'Chrome Rookie PSA 10', sport:'baseball', tier:'strong', estimatedValue:185, trending:true },
  { id:'luka-prizm-silver', player:'Luka Doncic', year:'2018-19', brand:'Panini', set:'Prizm Silver', sport:'basketball', tier:'monster', estimatedValue:420, trending:true },
  { id:'mahomes-auto-psa10', player:'Patrick Mahomes', year:'2017', brand:'Panini', set:'Prizm Rookie Auto PSA 10', sport:'football', tier:'monster', estimatedValue:12000, trending:true },
  { id:'mahomes-prizm', player:'Patrick Mahomes', year:'2017', brand:'Panini', set:'Prizm Rookie', sport:'football', tier:'strong', estimatedValue:380, trending:true },
  { id:'ohtani-auto-psa10', player:'Shohei Ohtani', year:'2018', brand:'Topps', set:'Chrome Rookie Auto PSA 10', sport:'baseball', tier:'monster', estimatedValue:15000, trending:true },
  { id:'ohtani-auto', player:'Shohei Ohtani', year:'2018', brand:'Topps', set:'Chrome Rookie Auto', sport:'baseball', tier:'monster', estimatedValue:1200, trending:true },
]

export const ALL_CARDS: Card[] = [
  ...TRENDING_CARDS,

  // BASKETBALL — LEGENDS
  { id:'lebron-chrome-psa10', player:'LeBron James', year:'2003-04', brand:'Topps', set:'Chrome Rookie PSA 10', sport:'basketball', tier:'monster', estimatedValue:8500 },
  { id:'lebron-chrome', player:'LeBron James', year:'2003-04', brand:'Topps', set:'Chrome Rookie', sport:'basketball', tier:'strong', estimatedValue:650 },
  { id:'jordan-fleer-psa9', player:'Michael Jordan', year:'1986-87', brand:'Fleer', set:'Rookie PSA 9', sport:'basketball', tier:'monster', estimatedValue:12000 },
  { id:'curry-prizm', player:'Stephen Curry', year:'2009-10', brand:'Panini', set:'Prizm Rookie', sport:'basketball', tier:'monster', estimatedValue:520 },
  { id:'durant-chrome-psa10', player:'Kevin Durant', year:'2007-08', brand:'Topps', set:'Chrome Rookie PSA 10', sport:'basketball', tier:'strong', estimatedValue:285 },
  { id:'giannis-prizm', player:'Giannis Antetokounmpo', year:'2013-14', brand:'Panini', set:'Prizm Rookie', sport:'basketball', tier:'strong', estimatedValue:380 },
  { id:'jokic-prizm', player:'Nikola Jokic', year:'2015-16', brand:'Panini', set:'Prizm Rookie', sport:'basketball', tier:'strong', estimatedValue:195 },

  // BASKETBALL — CURRENT STARS
  { id:'ant-prizm-psa10', player:'Anthony Edwards', year:'2020-21', brand:'Panini', set:'Prizm Rookie PSA 10', sport:'basketball', tier:'strong', estimatedValue:290 },
  { id:'tatum-prizm-silver', player:'Jayson Tatum', year:'2017-18', brand:'Panini', set:'Prizm Silver', sport:'basketball', tier:'strong', estimatedValue:320 },
  { id:'morant-prizm-psa10', player:'Ja Morant', year:'2019-20', brand:'Panini', set:'Prizm Rookie PSA 10', sport:'basketball', tier:'strong', estimatedValue:280 },
  { id:'zion-auto', player:'Zion Williamson', year:'2019-20', brand:'Panini', set:'Prizm Rookie Auto', sport:'basketball', tier:'monster', estimatedValue:450 },
  { id:'paolo-prizm-psa10', player:'Paolo Banchero', year:'2022-23', brand:'Panini', set:'Prizm Rookie PSA 10', sport:'basketball', tier:'strong', estimatedValue:165 },
  { id:'mitchell-prizm-silver', player:'Donovan Mitchell', year:'2017-18', brand:'Panini', set:'Prizm Silver', sport:'basketball', tier:'decent', estimatedValue:145 },
  { id:'trae-prizm', player:'Trae Young', year:'2018-19', brand:'Panini', set:'Prizm Rookie', sport:'basketball', tier:'decent', estimatedValue:120 },
  { id:'scoot-prizm', player:'Scoot Henderson', year:'2023-24', brand:'Panini', set:'Prizm Rookie', sport:'basketball', tier:'decent', estimatedValue:65 },
  { id:'miller-prizm', player:'Brandon Miller', year:'2023-24', brand:'Panini', set:'Prizm Rookie', sport:'basketball', tier:'base', estimatedValue:45 },

  // FOOTBALL — STARS
  { id:'lamar-prizm-psa10', player:'Lamar Jackson', year:'2018', brand:'Panini', set:'Prizm Rookie PSA 10', sport:'football', tier:'strong', estimatedValue:680 },
  { id:'lamar-prizm', player:'Lamar Jackson', year:'2018', brand:'Panini', set:'Prizm Rookie', sport:'football', tier:'decent', estimatedValue:140 },
  { id:'jefferson-prizm-psa10', player:'Justin Jefferson', year:'2020', brand:'Panini', set:'Prizm Rookie PSA 10', sport:'football', tier:'strong', estimatedValue:285 },
  { id:'chase-prizm-psa10', player:"Ja'Marr Chase", year:'2021', brand:'Panini', set:'Prizm Rookie PSA 10', sport:'football', tier:'strong', estimatedValue:195 },
  { id:'josh-prizm', player:'Josh Allen', year:'2018', brand:'Panini', set:'Prizm Rookie', sport:'football', tier:'strong', estimatedValue:280 },
  { id:'hurts-prizm', player:'Jalen Hurts', year:'2020', brand:'Panini', set:'Prizm Rookie', sport:'football', tier:'decent', estimatedValue:145 },
  { id:'purdy-prizm', player:'Brock Purdy', year:'2022', brand:'Panini', set:'Prizm Rookie', sport:'football', tier:'decent', estimatedValue:95 },
  { id:'stroud-prizm-psa10', player:'C.J. Stroud', year:'2023', brand:'Panini', set:'Prizm Rookie PSA 10', sport:'football', tier:'strong', estimatedValue:195 },
  { id:'maye-auto', player:'Drake Maye', year:'2024', brand:'Panini', set:'Prizm Rookie Auto', sport:'football', tier:'strong', estimatedValue:450 },
  { id:'mhj-prizm', player:'Marvin Harrison Jr.', year:'2024', brand:'Panini', set:'Prizm Rookie', sport:'football', tier:'strong', estimatedValue:120 },
  { id:'bo-prizm', player:'Bo Nix', year:'2024', brand:'Panini', set:'Prizm Rookie', sport:'football', tier:'decent', estimatedValue:85 },

  // BASEBALL — STARS
  { id:'soto-auto-psa10', player:'Juan Soto', year:'2018', brand:'Topps', set:'Chrome Rookie Auto PSA 10', sport:'baseball', tier:'monster', estimatedValue:890 },
  { id:'acuna-auto', player:'Ronald Acuña Jr.', year:'2018', brand:'Topps', set:'Chrome Rookie Auto', sport:'baseball', tier:'monster', estimatedValue:650 },
  { id:'tatis-auto-psa10', player:'Fernando Tatis Jr.', year:'2019', brand:'Topps', set:'Chrome Rookie Auto PSA 10', sport:'baseball', tier:'monster', estimatedValue:1200 },
  { id:'julio-chrome-psa10', player:'Julio Rodríguez', year:'2022', brand:'Topps', set:'Chrome Rookie PSA 10', sport:'baseball', tier:'strong', estimatedValue:195 },
  { id:'gunnar-chrome-psa10', player:'Gunnar Henderson', year:'2023', brand:'Topps', set:'Chrome Rookie PSA 10', sport:'baseball', tier:'strong', estimatedValue:165 },
  { id:'yamamoto-chrome', player:'Yoshinobu Yamamoto', year:'2024', brand:'Topps', set:'Chrome Rookie', sport:'baseball', tier:'decent', estimatedValue:95 },
  { id:'elly-chrome', player:'Elly De La Cruz', year:'2023', brand:'Topps', set:'Chrome Rookie', sport:'baseball', tier:'decent', estimatedValue:75 },
  { id:'witt-chrome-psa10', player:'Bobby Witt Jr.', year:'2022', brand:'Topps', set:'Chrome Rookie PSA 10', sport:'baseball', tier:'decent', estimatedValue:145 },
  { id:'trout-update-psa10', player:'Mike Trout', year:'2011', brand:'Topps', set:'Update Rookie PSA 10', sport:'baseball', tier:'monster', estimatedValue:3200 },
  { id:'griffey-ud-psa9', player:'Ken Griffey Jr.', year:'1989', brand:'Upper Deck', set:'Rookie PSA 9', sport:'baseball', tier:'monster', estimatedValue:380 },
  { id:'colt-chrome', player:'Colt Keith', year:'2024', brand:'Topps', set:'Chrome Rookie', sport:'baseball', tier:'base', estimatedValue:45 },
  { id:'merrill-chrome-base', player:'Jackson Merrill', year:'2024', brand:'Topps', set:'Chrome Rookie', sport:'baseball', tier:'base', estimatedValue:35 },
]

export function getCardById(id: string): Card | undefined {
  return ALL_CARDS.find(c => c.id === id)
}

export function getCardsByTier(tier: Card['tier'], count: number): Card[] {
  const pool = ALL_CARDS.filter(c => c.tier === tier)
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
