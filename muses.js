(() => {
  const associations = [
    [/渡|舟|船|归航|河流|码头|ferry|boat/i, '缆绳的水印、最后一声汽笛、摇晃的岸灯'],
    [/月|星辰|星空|moon/i, '枕边的霜、潮水的刻度、一小块天窗'],
    [/折柳|芦笛|笛|音乐|歌声|music/i, '指腹的薄茧、芦苇的空心、晚风里的余音'],
    [/鸿雁|飞鸟|乌鸦|夜莺|信天翁|鸟|bird/i, '失落的翎羽、半空的标点、远去的振翅声'],
    [/古池|湖心|小岛|湖|pond|lake/i, '倒映的苇尖、散开的圆、搁浅的木桨'],
    [/森林|橄榄树|橡树|枝|松|树|forest/i, '掌心的苔痕、树皮下的年轮、断续的脚印'],
    [/秋|落叶|银杏|蝉鸣|autumn/i, '叶脉上的光、扫帚的沙响、一枚蝉蜕'],
    [/风车|风声|荒原|沙漠|wind/i, '转轴的吱呀声、干裂的河床、低飞的草籽'],
    [/紫木槿|玫瑰|水仙|香气|蝴蝶|花|rose/i, '花蕊的阴影、指尖的金粉、溢出院墙的香气'],
    [/门|巴黎|街|巷|灯光|street/i, '一扇虚掩的窗、拐角的鞋跟声、钥匙的齿痕'],
    [/镜子|玻璃|倒影|mirror/i, '一层水汽、反写的名字、被光抹去的脸'],
    [/图书馆|迷宫|马孔多|书|信纸|library/i, '未拆的信、错页的地图、分岔的走廊'],
    [/日常器物|碗|袜|厨房|杯|kitchen/i, '晾衣绳的弧线、陶瓷上的冰裂纹、一团未织完的线'],
    [/海|白鲸|鲸|潮汐|浪|ocean/i, '呼吸的水柱、漂流木、蓝得发白的天际'],
    [/等|等待|迟到|waiting/i, '慢了一拍的时钟、凉掉的茶、门外的足音'],
    [/雨|湿|伞|rain/i, '檐下的水线、倒悬的路灯、伞骨'],
    [/故乡|家|父|母|童年|home/i, '门缝的光、失了釉的碗、旧钥匙'],
    [/海|远|旅|岸|sea/i, '退潮线、盐渍、口袋里的车票'],
    [/夜|孤|失|离|寂|night/i, '空椅、窗影、停在半空的手'],
    [/春|花|新|喜|笑|spring/i, '初芽、窗台的花粉、拆开的信封'],
    [/雪|冷|冬|snow/i, '呵出的白雾、雪线、炉火的余温'],
    [/车|站台|train/i, '票根、站名的回声、错身的倒影'],
    [/梦|忘|忆|旧|想念/i, '褪色的背面、断续的录音、年轮'],
    [/黄昏|夕阳|晚霞|落日/i, '窗沿的金边、归鸟、长过街道的影子']
  ];
  window.PoetMuses = {
    local(text) {
      const words = associations.filter(([pattern])=>pattern.test(text)).map(([,s])=>s.split('、'));
      if (!words.length) {
        const fragment = text.trim().split(/[，。！？、\s]/).filter(Boolean).at(-1)?.slice(-6);
        return fragment ? ['片刻的停顿','被省略的声音','记忆的背面'] : [];
      }
      return [...new Set([0,1,2].flatMap(i=>words.map(w=>w[i])))].slice(0,4);
    },
    prompt:'从下面的创作素材提炼四个具体、有新意、可延展的文学意象，回应其细节与语气，不要情绪标签、解释或续写。只返回 JSON {"images":["意象"]}。每个意象不超过十二字。',
    read(data) {
      const words = Array.isArray(data?.images) ? data.images.filter(w=>typeof w==='string' && w.trim() && w.length<=24) : [];
      if (!words.length) throw new Error('未获得意象，请重试。');
      return [...new Set(words)].slice(0,4);
    }
  };
})();
