export type Card = {
  id: number
  title: string       // 카드 안의 큰 제목 (Title Case)
  labelTitle: string  // 회전된 라벨용 (소문자)
  date: string        // 'december, twelve' 같은 풍의 텍스트
  color: string       // 카드 배경
}

// 원본 fff.cmiscm.com 메인의 카드들. 색은 관찰한 RGB 그대로/근사.
export const CARDS: Card[] = [
  { id: 1,  title: 'Surface Waves',      labelTitle: 'surface waves',     date: 'december, twelve',   color: '#1d8aa3' },
  { id: 2,  title: 'Raining Men',        labelTitle: 'raining men',       date: 'december, twelve',   color: '#27a4be' },
  { id: 3,  title: 'Ripples on the Green', labelTitle: 'ripples on the green', date: 'december, twelve', color: '#3aae62' },
  { id: 4,  title: 'Flip Clock',         labelTitle: 'flip clock',        date: 'december, twelve',   color: '#83ba3a' },
  { id: 5,  title: 'The Scream',         labelTitle: 'the scream',        date: 'february, thirteen', color: '#544cbb' },
  { id: 6,  title: 'Plant Trees',        labelTitle: 'plant trees',       date: 'december, twelve',   color: '#229ba8' },
  { id: 7,  title: 'Hue Blending',       labelTitle: 'hue blending',      date: 'december, twelve',   color: '#8dc63f' },
  { id: 8,  title: 'Wiper Typography',   labelTitle: 'wiper typography',  date: 'january, thirteen',  color: '#6557d4' },
  { id: 9,  title: 'Triangulation',      labelTitle: 'triangulation',     date: 'december, twelve',   color: '#c98c4a' },
  { id: 10, title: 'Spiral',             labelTitle: 'spiral',            date: 'december, twelve',   color: '#3a6abc' },
  { id: 11, title: 'Color Pixelated',    labelTitle: 'color pixelated',   date: 'december, twelve',   color: '#ffc800' },
  { id: 12, title: 'Universe Panorama',  labelTitle: 'universe panorama', date: 'december, twelve',   color: '#c13227' },
  { id: 13, title: "Campbell's Soup 3D", labelTitle: "campbell's soup 3d", date: 'november, twelve',   color: '#cc372b' },
  { id: 14, title: 'Bokeh',              labelTitle: 'bokeh',             date: 'november, twelve',   color: '#d94034' },
  { id: 15, title: 'Sheep',              labelTitle: 'sheep',             date: 'May, thirteen',      color: '#5a55c0' },
]
