import type { RoastResult } from '../composables/useDesires';

const ROAST_TEMPLATES: RoastResult[] = [
  {
    flaw1: "你上次买的同类产品现在还在柜子深处吃灰呢。",
    flaw2: "这东西使用频率绝对不超过一个月一次，平均单次使用成本极高。",
    flaw3: "它除了刚拿到手那天能给你多巴胺，之后只会占用你宝贵的空间。",
    conclusion: "别买了，把这钱存进你的理财账户或者请自己吃顿好的不香吗？"
  },
  {
    flaw1: "仔细看看它的参数，这完全就是智商税的代名词。",
    flaw2: "想象一下搬家的时候，你会多希望自己当初没买这块‘砖头’。",
    flaw3: "你真的缺这个吗？还是只是今天工作太累想花钱解压？",
    conclusion: "冷静！它根本配不上你辛辛苦苦赚来的工资。"
  },
  {
    flaw1: "其实你可以用家里现有的物品完美平替它的功能。",
    flaw2: "这东西清洗/维护起来巨麻烦，你确定你有那个耐心吗？",
    flaw3: "别被商家的营销话术骗了，它解决的只是‘伪需求’。",
    conclusion: "听我的，48小时后你绝对会感谢现在没有下单的自己。"
  }
];

export async function simulateRoast(itemName: string): Promise<RoastResult> {
  // Simulate network delay (1.5s to 3s)
  const delay = Math.floor(Math.random() * 1500) + 1500;
  
  return new Promise((resolve) => {
    setTimeout(() => {
      // Pick a random template and maybe inject the item name
      const template = ROAST_TEMPLATES[Math.floor(Math.random() * ROAST_TEMPLATES.length)];
      
      // We can deep copy and inject item name for a bit of personalization
      const result: RoastResult = {
        flaw1: template.flaw1.replace('这东西', `这个【${itemName}】`),
        flaw2: template.flaw2.replace('这东西', `【${itemName}】`),
        flaw3: template.flaw3.replace('这东西', `【${itemName}】`),
        conclusion: template.conclusion
      };
      
      resolve(result);
    }, delay);
  });
}
