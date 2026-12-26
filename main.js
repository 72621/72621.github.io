const projects = [
 ['云端造物局','模拟','AeroLab-Dev','TypeScript · 3D','在像素机场调试飞机，用双机对照试飞观察升力和失速。','四人协作项目。可以在风洞里调整参数，再让两架飞机同时起飞，比较不同设置对飞行姿态的影响。'],
 ['标智通','AI','team-project','Vue · AI','从拆解招标要求到核对引用，协助团队编制和复查投标文件。','中国联通 AI 黑客松团队原型，支持对比整改前后的文稿。演示使用模拟材料，生成内容需要人工审核。'],
 ['温室大棚系统','硬件','stm32-greenhouse','STM32F103 · ESP8266','监测空气温湿度、土壤湿度和光照，在 OLED 屏上查看数据、设置报警阈值。','控制板通过 ESP8266 接入 OneNET，使用 MQTT 上报读数并接收控制指令。板上还配有三路继电器，可连接外部设备。'],
]
const $=s=>document.querySelector(s)
const modal=$('dialog')
projects.forEach(([name,category,repo,stack,summary,description],index)=>{
 const card=document.createElement('button')
 card.className='card'
 card.dataset.category=category
 const greenhouse=repo==='stm32-greenhouse'
 const aero=repo==='AeroLab-Dev'
 const cover= aero ? '<img class="airport" src="aerolab.png" alt="云端造物局的像素机场，包含设计工坊、塔台、虚拟风洞和试飞跑道">' :
 greenhouse ? '<img class="board" src="greenhouse.jpg" alt="温室大棚控制板实物，配有 OLED 屏和三路继电器">' : '<div class="cover" style="background-position:0% 83%"></div>'
 card.innerHTML=cover+'<div class="copy"><small>0'+(index+1)+' / '+category+'</small><h3>'+name+'<span>↗</span></h3><p>'+summary+'</p><em>'+stack+'</em></div>'
 card.onclick=()=>{
 const link='<a class="cta" href="https://github.com/72621/'+repo+'">'+(greenhouse?'私有仓库（需授权）':'查看仓库')+' ↗</a>'
 const photo=aero?' <a class="photo-link" href="aerolab.png">查看原图 ↗</a>':greenhouse?' <a class="photo-link" href="greenhouse.jpg">查看实物原图 ↗</a>':''
 $('#detail').innerHTML=cover+'<div class="copy"><small>'+stack+'</small><h2 id="title">'+name+'</h2><p>'+summary+description+'</p>'+link+photo+'</div>'
 modal.showModal()
 }
 $('#cards').append(card)
 if(greenhouse) card.id='greenhouse'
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

function openGreenhouse(){
 if(location.hash==='#greenhouse' && !modal.open) $('#greenhouse').click()
}
window.addEventListener('hashchange',openGreenhouse)
modal.addEventListener('close',()=>{if(location.hash==='#greenhouse') history.replaceState(null,'','#projects')})
openGreenhouse()
