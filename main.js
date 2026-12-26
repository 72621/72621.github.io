const projects = [
 ['云端造物局','模拟','AeroLab-Dev','TypeScript · 3D','在像素机场调试飞机，用双机对照试飞观察升力和失速。','四人协作项目。可以在风洞里调整参数，再让两架飞机同时起飞，比较不同设置对飞行姿态的影响。'],
 ['坦克大战','游戏','tank-battle','JavaScript · Canvas','驾驶坦克穿过战场，在一关关对战中争取更高分数。','游戏画面由 HTML Canvas 绘制，界面同步显示分数、生命值和当前关卡。'],
 ['标智通','AI','team-project','Vue · AI','从拆解招标要求到核对引用，协助团队编制和复查投标文件。','中国联通 AI 黑客松团队原型，支持对比整改前后的文稿。演示使用模拟材料，生成内容需要人工审核。'],
 ['动感音乐摩天轮','硬件','FerrisWheel-WebTools','WBA · Fork','把音乐节奏和摩天轮结合起来的嵌入式系统竞赛项目。','这是我从 MinANSun Fork 的仓库。原项目入围 2026 全国大学生嵌入式芯片与系统设计竞赛东部赛区复赛。']
]
const $=s=>document.querySelector(s)
const modal=$('dialog')
projects.forEach(([name,category,repo,stack,summary,description],index)=>{
 const card=document.createElement('button')
 card.className='card'
 card.dataset.category=category
 const cover='<div class="cover" style="background-position:'+(index%2*100)+'% '+(index<2? '17':'83')+'%"></div>'
 card.innerHTML=cover+'<div class="copy"><small>0'+(index+1)+' / '+category+'</small><h3>'+name+'<span>↗</span></h3><p>'+summary+'</p><em>'+stack+'</em></div>'
 card.onclick=()=>{
 $('#detail').innerHTML=cover+'<div class="copy"><small>'+stack+'</small><h2 id="title">'+name+'</h2><p>'+summary+description+'</p><a class="cta" href="https://github.com/72621/'+repo+'">查看仓库 ↗</a></div>'
 modal.showModal()
 }
 $('#cards').append(card)
})
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
for(const category of ['全部',...new Set(projects.map(p=>p[1]))]){
 const filter=document.createElement('button')
 filter.textContent=category
 filter.setAttribute('aria-pressed',category==='全部')
 filter.onclick=()=>{
 for(const b of document.querySelectorAll('.filters button')) b.setAttribute('aria-pressed',b===filter)
 for(const card of document.querySelectorAll('.card')) card.hidden=category!=='全部'&&category!==card.dataset.category
 }
 $('.filters').append(filter)
}
