import type { LiveFeedEvent } from '../types'

const avatars = ['🏀','⚾','🏈','🃏','⭐','🔥','💎','👑']
const av = (i: number) => avatars[i % avatars.length]

export const SEED_EVENTS: LiveFeedEvent[] = [
  { id:'fe1',  type:'hit',      userName:'Mike T.',    message:'just pulled a',              cardName:'Victor Wembanyama Prizm Rookie PSA 10',            value:850,  productName:'Value Drop #001',      timeAgo:'just now',  avatar:av(0) },
  { id:'fe2',  type:'purchase', userName:'Jordan K.',  message:'grabbed 2 spots in',                                                                                productName:'Elite Drop #001',      timeAgo:'1m ago',    avatar:av(1) },
  { id:'fe3',  type:'reveal',   userName:'Sarah M.',   message:'just revealed a',            cardName:'Jayden Daniels Prizm Rookie Auto PSA 10',          value:750,  productName:'Rookie Rush',          timeAgo:'2m ago',    avatar:av(2) },
  { id:'fe4',  type:'hit',      userName:'Tyler B.',   message:'hit a PSA 10 —',             cardName:'Caleb Williams Prizm Rookie Auto',                 value:1200, productName:'Mid-Tier Drop #001',   timeAgo:'3m ago',    avatar:av(3) },
  { id:'fe5',  type:'purchase', userName:'Chris L.',   message:'just bought into',                                                                                  productName:'Ultra Drop #001',      timeAgo:'4m ago',    avatar:av(4) },
  { id:'fe6',  type:'reveal',   userName:'Ashley R.',  message:'revealed a',                 cardName:'Caitlin Clark Prizm WNBA PSA 10',                  value:680,  productName:'Prime Heat',           timeAgo:'5m ago',    avatar:av(5) },
  { id:'fe7',  type:'hit',      userName:'Devon W.',   message:'opened a monster —',         cardName:'Patrick Mahomes Prizm Rookie',                     value:380,  productName:'Premium Drop #001',    timeAgo:'6m ago',    avatar:av(6) },
  { id:'fe8',  type:'chase',    userName:'',           message:'🔥 CHASE STILL LIVE on',                                                                            productName:'Elite Drop #001',      timeAgo:'',          avatar:'🔥'  },
  { id:'fe9',  type:'purchase', userName:'James P.',   message:'claimed 1 spot in',                                                                                 productName:'Value Drop #001',      timeAgo:'7m ago',    avatar:av(7) },
  { id:'fe10', type:'reveal',   userName:'Katie S.',   message:'just revealed a',            cardName:'Paul Skenes Chrome Rookie PSA 10',                 value:680,  productName:'Vault Chase',          timeAgo:'8m ago',    avatar:av(0) },
  { id:'fe11', type:'hit',      userName:'Marcus J.',  message:'pulled a graded gem —',      cardName:'Luka Doncic Prizm Silver',                         value:420,  productName:'Entry Drop #001',      timeAgo:'9m ago',    avatar:av(1) },
  { id:'fe12', type:'purchase', userName:'Nina C.',    message:'bought 3 spots in',                                                                                 productName:'Mid-Tier Drop #001',   timeAgo:'10m ago',   avatar:av(2) },
  { id:'fe13', type:'reveal',   userName:'Ryan F.',    message:'revealed a',                 cardName:'Lamar Jackson Prizm Rookie PSA 10',                value:680,  productName:'Prime Heat',           timeAgo:'11m ago',   avatar:av(3) },
  { id:'fe14', type:'soldout',  userName:'',           message:'⚡ SOLD OUT — Value Drop #000 went fast. New drop coming soon.',                                                                          timeAgo:'',          avatar:'⚡'  },
  { id:'fe15', type:'hit',      userName:'Elena V.',   message:'landed a beauty —',          cardName:'Juan Soto Chrome Rookie Auto PSA 10',              value:890,  productName:'Ultra Drop #001',      timeAgo:'12m ago',   avatar:av(4) },
  { id:'fe16', type:'purchase', userName:'Derrick A.', message:'went all-in with 4 spots in',                                                                       productName:'Elite Drop #001',      timeAgo:'13m ago',   avatar:av(5) },
  { id:'fe17', type:'reveal',   userName:'Priya T.',   message:'just revealed a',            cardName:'Fernando Tatis Jr. Chrome Auto PSA 10',            value:1200, productName:'Vault Chase',          timeAgo:'14m ago',   avatar:av(6) },
  { id:'fe18', type:'hit',      userName:'Zach M.',    message:'pulled the chase —',         cardName:'Shohei Ohtani Chrome Rookie Auto',                 value:1200, productName:'Premium Drop #001',    timeAgo:'15m ago',   avatar:av(7) },
]

export const BIG_HITS = [
  { id:'bh1', userName:'Tyler B.',   cardName:'Caleb Williams Prizm Rookie Auto PSA 10',    sport:'football',   value:1200, drop:'Mid-Tier Drop',    timeAgo:'3 days ago' },
  { id:'bh2', userName:'Elena V.',   cardName:'Shohei Ohtani Chrome Rookie Auto',           sport:'baseball',   value:1200, drop:'Ultra Drop',       timeAgo:'1 week ago' },
  { id:'bh3', userName:'Marcus J.',  cardName:'Jayden Daniels Prizm Rookie Auto PSA 10',    sport:'football',   value:850,  drop:'Value Drop',       timeAgo:'5 days ago' },
  { id:'bh4', userName:'Priya T.',   cardName:'Victor Wembanyama Prizm Rookie PSA 10',      sport:'basketball', value:850,  drop:'Entry Drop',       timeAgo:'2 weeks ago' },
  { id:'bh5', userName:'Ryan F.',    cardName:'Patrick Mahomes Prizm Rookie Auto',          sport:'football',   value:380,  drop:'Premium Drop',     timeAgo:'3 weeks ago' },
  { id:'bh6', userName:'Ashley R.',  cardName:'Caitlin Clark Prizm WNBA PSA 10',           sport:'basketball', value:680,  drop:'Rookie Rush Board', timeAgo:'4 days ago' },
  { id:'bh7', userName:'Devon W.',   cardName:'Paul Skenes Chrome Rookie PSA 10',           sport:'baseball',   value:680,  drop:'Vault Chase Board', timeAgo:'1 week ago' },
  { id:'bh8', userName:'Katie S.',   cardName:'Luka Doncic Prizm Silver',                   sport:'basketball', value:420,  drop:'Value Drop',        timeAgo:'2 days ago' },
]
