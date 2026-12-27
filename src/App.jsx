import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Clapperboard, Copy, Film, LampDesk, LibraryBig, Moon, PanelsTopLeft, Printer, Radio, Sun, Ticket, Volume2, X } from 'lucide-react'
import works from './works.json'
import filmStudies from './film-studies.json'
import { gsap } from './vendor/index.js'
import './style.css'

const IMAGE_ASSETS = {
  ROOM_BG: `${import.meta.env.BASE_URL}screening-room-daylight.png`, // 16:9，完整房间底图
  PROJECTOR_IMG: '',         // 1:1，黑底独立素材
  SCREEN_IMG: '',            // 4:3，黑底独立素材
  CABINET_IMG: '',           // 3:4，黑底独立素材
  TYPEWRITER_IMG: '',        // 1:1，黑底独立素材
  DIRECTOR_CHAIR_IMG: '',    // 1:1，黑底独立素材
}

const RESUME_DATA = {
  filmStudies,
  name: '黄柏泓',
  email: '2501210927@stu.pku.edu.cn',
  phone: '15389089498',
  wechatQr: '',
  focus: '模型策略产品经理实习生 · 情感智能方向',
  availability: '2028 届 · 可立即到岗 · 可实习 6 个月',
  statement: [
    '第一次认真思考“人能否与 AI 建立真实的情感连接”，是在看完电影《Her》之后。打动我的是她在对话里恰到好处的停顿、会犹豫、会追问，甚至在彼此靠近的过程中拥有自己的生长轨迹。能接住人微妙心绪、有分寸也有温度才是机器真正让人产生信赖与依恋的原因。在实习中，我也会看到用户并不喜欢永远顺从的“情绪满足机器”。作为北京大学中国当代文学在读硕士，我长期始终着迷于人与人之间那些藏在潜台词、留白与语气里的瞬间。',
    '后来深度体验猫箱、Zeta 等产品时，这种感受变得愈发具体。在猫箱里，声音与即时回应带来很轻盈的陪伴感，深夜随口说一句近况就能得到回应，让人短暂卸下防备；在 Zeta 里，高自由度的剧情共创与角色张力则让我看到，当对话拥有“故事感”时，情感连接会被成倍放大。但也正是在一次次长达数百轮的聊天中，我清楚地感受到当下模型最容易让人“出戏”的瞬间：角色突然忘了几天前说好的约定，在用户只想被安静听完时急着给建议，或者在情绪高潮处越界替用户做决定。那些微微失真的缝隙提醒我，情感智能的上限，其实藏在对人性幽微之处的精准体察里。',
    '带着这份好奇，我去做 AI 角色扮演与情感陪伴产品经理实习生，尝试把这些感性直觉变成可验证的策略与标准。无论是从高付费用户的长对话里捕捉“沉浸阅读”需求、复盘点踩去治理模型代写，还是结合留存差异设计记忆机制、搭建长对话评测集，并用 Vibe Coding 与 Agent 加速验证，我都真切看到：当人类对叙事节奏、边界感与共情的理解被拆解为扎实的数据与评测标准时，角色的回应就会明显变得更自然，用户的聊天深度与留存也随之稳步提升。',
    '面向未来，我相信情感智能不会停留在“更像人”的修辞模仿，而是会从单次聊天的情绪安抚，走向拥有长期记忆、稳定人格与生活延展感的真正共生——它既能在人脆弱时提供不越界的倾听，也能在日常里激发人的表达欲与创造力。读到贵团队“以人类世代积累的智慧、审美与真实互动的温度为源泉，将专业判断转化为极致数据与科学评测”的理念时，我感到由衷共鸣。希望能加入情感智能方向，把我作为创作者对文字与人心的敏锐感知，以及在 AI 陪伴场景中的观察与实践带进团队，一起打磨出真正让人愿意长久信赖的交互体验。',
  ],
  education: [
    ['2025.09 至今', '北京大学 · 中国语言文学系', '中国当代文学 · 硕士研究生'],
    ['2021.09–2025.09', '北京大学 · 中国语言文学系', '汉语言文学与经济学 · 双学位'],
  ],
  honors: '国家奖学金、北京大学三好学生、北京大学二等奖学金、冯燊均奖学金、北京大学社会工作奖',
  roles: [
    {
      company: '元石科技', date: '2026.09–2026.12',
      role: '产品经理实习生 · AI 角色扮演与情感陪伴',
      summary: '围绕付费用户的续聊率、聊天深度与长期留存，优化角色主动回应、情绪表达和记忆策略。',
      results: [
        ['人均每日聊天量', '+11%'],
        ['聊天时长中位数', '+10.2%'],
        ['活跃用户次日留存率', '63.9% → 67.4%', '提升 3.5 个百分点'],
      ],
      cases: [
        ['一键续写与沉浸阅读', '复盘付费用户对话，归纳出五类用户画像。在 110 名高付费用户的样本中，续写占比从前 5 轮的 3.0% 上升至 200 轮后的 9.6%。部分用户想暂时放下共创，跟着故事读下去。我推动 Continue 一键续写功能进入灰度内测，保留随时接手的入口。内测用户续聊率与人均轮次均有提升。'],
        ['区分主动续聊与被迫纠错', '复核点踩内容后发现，36.6% 的负反馈源于模型替用户说话或行动，用户追加的纠错消息也会虚增聊天轮次。我按当轮意图重写提示词，让模型从其他角色的反应写起。设计 A/B 实验与盲评规则，衡量承接设定、推进剧情且不替用户做决定的回复占比，辅看 24 小时主动续写和重复纠错。'],
        ['AI 角色朋友圈', '为承接角色卡剧情结束后的互动，主导朋友圈内测策略与原型验证。根据角色设定、用户身份与近期对话设计日常动态、离线回访和首帖回应，按轮次和最近互动时间安排角色发帖与评论，限制每日频次。用 Vibe Coding 制作原型，连同 PRD 交付开发。'],
        ['分层记忆与长对话评测', '分析 8,522 段会话，集中深聊组与广泛探索组最常聊角色的轮次占比中位数分别为 66.5% 和 6.2%。据此分开衡量单角色回访与平台留存。复玩时保留角色口吻，让用户选择是否延续关系，长期陪伴则恢复上次场景与未完成的约定。从 12 个模拟场景各取 4 个阶段，构建 48 组配对测试（96 题），标注证据和判分标准，检验偏好记忆与倾听能力。'],
        ['日区角色文风与 Agent 技能', '拆解日式恋爱轻喜剧的叙事风格和对话节奏，设计文风预设，明确角色接话、情绪推进与留白停顿，参与线上 A/B 实验。将样文分析、规则提炼与对照整理为可复用的 Agent 技能，并配套示例。'],
      ],
    },
    {
      company: '北京大学出版社', role: '编辑实习生',
      summary: '审校教育学、政治学、文学和艺术学书稿，推敲用词与语义衔接，核对前后表述的一致性。',
    },
    {
      company: '北京大学艺术与商业研究中心', date: '2023.05–2023.09',
      role: '文化项目策划与内容研究实习生',
      summary: '撰写北京大学与泡泡玛特的联合展览策划案，提出推广渠道建议，参与桌游调研测评和大师课策划。',
    },
  ],
  practice: [
    ['文学创作', '创作《回响》《雪线》《沉默无声》等小说，以及散文与诗歌。'],
    ['互动叙事', '制作校园求职题材的分支叙事网页游戏《未名·秋招季》，围绕简历准备、岗位投递与去向选择设计多线剧情。'],
    ['组织协作', '担任艺术学院学术部部长、校团委学术科创部学术委员，统筹校学术交流节艺术展，吸引逾 300 人次参与。'],
  ],
  skills: [
    ['用户研究与模型策略', '从长对话、点踩与留存差异中识别需求，设计角色记忆、主动回应和对话边界。'],
    ['模型评测', '设计 A/B 实验、配对测试和盲评规则，标注对话证据与判分标准，区分有效续聊和重复纠错。'],
    ['AI 与 Agent', '熟悉主流大模型的文风与交互差异，用 Agent 和 Vibe Coding 分析会话、构建评测集、制作交互原型。'],
    ['文本与叙事', '从文学细读、小说创作与书稿审校出发，拆解人物口吻、叙事节奏与情绪推进，设计角色文风预设。'],
    ['英语', '雅思 7.0 · 大学英语六级 580 分'],
  ],
  projects: [
    { title:"文学死了吗", type:"文学口播", art:"cinema", video:`${import.meta.env.BASE_URL}literature.mp4`, body:"黄柏泓 · 文学口播作品", url:"" },
    { title:'未名·秋招季', type:'选择驱动网页游戏', art:'autumn', stack:'React · TypeScript · Vite · 分支叙事', body:'在燕园度过十二周秋招。配置简历、投递岗位，在文学初心和就业现实之间做出自己的选择。', preview:`${import.meta.env.BASE_URL}frame-autumn.png`, url:'https://kenan14121412-sketch.github.io/weiming-autumn-site/' },
    { title:'私人放映室', type:'交互简历与作品集', art:'cinema', preview:IMAGE_ASSETS.ROOM_BG, stack:'React · Tailwind CSS · Lucide · Canvas · Web Audio API', body:'用物件组织文学作品、研究和履历。访问者可以自由探索，也可切换至便于快速阅读和打印的简历。', url:import.meta.env.BASE_URL },
  ],
  novels: [
    ['雪线','小说','川西高原 · 记忆与距离','snow'],
    ['回响','小说','都市悬疑 · 心理迷宫','echo'],
    ['沉默无声','小说','校园叙事 · 沉默与旁观','silent'],
    ['息吹（改编）','改编小说','东京盛夏 · 日常的裂隙','breath'],
    ['夜','散文','散文作品','echo'],
    ['城市','诗歌','诗歌作品','silent'],
    ['诊所','诗歌','诗歌作品','breath'],
  ].map(([title,genre,caption,art]) => ({title,genre,caption,art,body:works[title]})),
  paper: {
    title:'从“说书”到“失语”：赵树理〈刘二和与王继圣〉中的声音政治',
    abstract:'从叙事中声音的分配入手，考察谁能开口、谁的声音被转述、谁被迫沉默，并追踪说书式叙事如何使这些差异变得可感。',
    map:['说书传统 · 叙述者如何组织众声','发言位置 · 谁拥有解释事件的权力','失语处境 · 沉默如何形成并被叙述'],
  },
  books: [
    ['《理解媒介》','麦克卢汉','把媒介看作塑造感知与社会关系的形式。读文本时也可以问：声音经过何种形式才抵达读者？'],
    ['《规训与惩罚》','米歇尔·福柯','规训通过日常空间、观察与时间安排发挥作用。学校场景中的座位、考核和公开惩罚，可作为细读的起点。'],
    ['《赵树理文集》','赵树理','沿着说书语调、人物对白与叙述者的转述，追问口语如何进入书面叙事。'],
  ],
  posters: [
    ['短剧改编','九场悬疑短剧','8–10 分钟 · 预计片长','用重复道具埋设伏笔，安排视角切换以及声音线索的出现顺序。','echo'],
    ['竖屏口播','时间码拉片','约 4 分钟 · 拆解样片','逐项记录构图、剪点、字幕与插图变化，标注保留的停顿和需重新对齐的字幕。','breath'],
    ['角色对话','日区 AI 本地化','9 类 · 文风提示词','使用同场景对照例，检查接话节奏、对白比例、情绪推进和角色边界。','silent'],
  ],
  images: IMAGE_ASSETS,
}

const D = RESUME_DATA
const stopMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const sequence = (n) => Array.from({length:n}, (_, i) => i)
const rooms = [
  ['project', '银幕与放映机', '交互项目', Film],
  ['archive', '学术档案柜', '教育与研究', LibraryBig],
  ['desk', '台灯与打字机', '个人陈述', LampDesk],
  ['posters', '海报墙', '幕后手记', PanelsTopLeft],
  ['contact', '场记板与票根', '联系与打印', Clapperboard],
]

function useSound() {
  const [enabled,setEnabled] = useState(false)
  const audio = useRef(null)
  const bed = useRef(null)
  function context() {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return null
    audio.current ||= new Audio()
    return audio.current
  }
  async function toggle() {
    if (bed.current) {
      bed.current.stop()
      bed.current = null
      setEnabled(false)
      return
    }
    try {
      const ctx = context()
      if (!ctx) return
      await ctx.resume()
      if (bed.current) return
      const sample = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
      const data = sample.getChannelData(0)
      for (let i=0; i<data.length; i++) {
        const phase = i / ctx.sampleRate
        const flutter = Math.pow((1 + Math.sin(phase * 2 * Math.PI * 18)) / 2, 9)
        data[i] = (Math.random() * 2 - 1) * (0.055 + flutter * 0.17) + Math.sin(phase * 2 * Math.PI * 72) * flutter * 0.055
      }
      const source = ctx.createBufferSource()
      const gain = ctx.createGain()
      gain.gain.value = 0.19
      source.buffer = sample
      source.loop = true
      source.connect(gain).connect(ctx.destination)
      source.start()
      bed.current = source
      setEnabled(true)
    } catch {
      setEnabled(false)
    }
  }
  function play(kind) {
    const ctx = audio.current
    if (!bed.current || !ctx) return
    const config = { key:[0.05,1700,620,0.1], slide:[0.28,390,110,0.09], clap:[0.12,2350,420,0.33], film:[0.17,750,170,0.11], paper:[0.15,1100,560,0.08] }
    const [length, start, end, level] = config[kind] || config.paper
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * length), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i=0; i<data.length; i++) data[i] = Math.random() * 2 - 1
    const source = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()
    const time = ctx.currentTime
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(start,time)
    filter.frequency.exponentialRampToValueAtTime(end,time+length)
    gain.gain.setValueAtTime(level,time)
    gain.gain.exponentialRampToValueAtTime(0.001,time+length)
    source.buffer = buffer
    source.connect(filter).connect(gain).connect(ctx.destination)
    source.start()
  }
  return { enabled, toggle, play }
}

function Art({kind,children}) {
  return <div className={'art '+kind} aria-hidden="true"><i/><b/><em/>{children}</div>
}

function Dust({ motion, onPlate }) {
  const canvas = useRef(null)
  useEffect(() => {
    if (!motion || stopMotion()) return
    const el = canvas.current
    const ctx = el.getContext('2d')
    const stars = sequence(68).map(() => [Math.random(),Math.random(),Math.random(),Math.random()])
    let dx=0,dy=0,frame
    const room = el.parentElement
    const move = e => { const r=room.getBoundingClientRect(); dx=(e.clientX-r.left)/r.width-0.5; dy=(e.clientY-r.top)/r.height-0.5 }
    const reset = () => {dx=0;dy=0}
    const resize = () => {el.width=el.clientWidth*devicePixelRatio;el.height=el.clientHeight*devicePixelRatio}
    function draw(time) {
      ctx.clearRect(0,0,el.width,el.height)
      for (const [x,y,r,a] of stars) {
        const z=(x + time*0.000012*(0.5+r))%1
        const py=onPlate?0.49-z*0.07+(y-0.5)*z*0.18:0.63-z*0.20+(y-0.5)*z*0.39
        const px=onPlate?0.13+z*0.26:0.215+z*0.45
        ctx.beginPath()
        ctx.fillStyle='rgba(255,221,157,'+(0.12+0.48*a)+')'
        ctx.arc((px+dx*r*0.023)*el.width,(py+dy*r*0.05)*el.height,(0.4+r*1.15)*devicePixelRatio,0,Math.PI*2)
        ctx.fill()
      }
      frame=requestAnimationFrame(draw)
    }
    resize()
    const observer=new ResizeObserver(resize)
    observer.observe(el)
    room.addEventListener('pointermove',move)
    room.addEventListener('pointerleave',reset)
    frame=requestAnimationFrame(draw)
    return () => {cancelAnimationFrame(frame);observer.disconnect();room.removeEventListener('pointermove',move);room.removeEventListener('pointerleave',reset)}
  },[motion,onPlate])
  return <canvas className="dust" ref={canvas} aria-hidden="true"/>
}

function Prop({type, label, action, image, onPlate, route, children}) {
  return <button className={'prop '+type+(onPlate && !image?' plate-hotspot':'')} data-route={route} aria-label={label} onClick={action}>
    {image ? <img src={image} alt="" className="prop-image"/> : !onPlate && children}
  </button>
}

function Room({project,index,open,change,lit}) {
  const [curtainsOpen,setCurtainsOpen]=useState(false)
  const A=D.images
  const onPlate=Boolean(A.ROOM_BG)
  const room=useRef(null)
  const marker=useRef(null)
  const zoom=useRef(null)
  const opening=useRef(false)
  const activeTarget=useRef(null)
  const targetFor=e=>e.target.closest('button[data-route]')
  function focus(target,scale){
    const r=room.current.getBoundingClientRect()
    const t=target.getBoundingClientRect()
    const x=(t.left+t.width/2-r.left)/r.width*100
    const y=(t.top+t.height/2-r.top)/r.height*100
    if(marker.current){
      marker.current.style.left=(t.left-r.left)/r.width*100+'%'
      marker.current.style.top=(t.top-r.top)/r.height*100+'%'
      marker.current.style.width=t.width/r.width*100+'%'
      marker.current.style.height=t.height/r.height*100+'%'
      marker.current.style.opacity='1'
    }
    if(stopMotion())return
    zoom.current?.kill()
    zoom.current=gsap.to(room.current,{scale,transformOrigin:x+'% '+y+'%',duration:.55,ease:'power2.out',overwrite:'auto'})
  }
  function reset(){
    if(opening.current)return
    activeTarget.current=null
    if(marker.current)marker.current.style.opacity='0'
    zoom.current?.kill()
    zoom.current=gsap.to(room.current,{scale:1,duration:.6,ease:'power2.out',overwrite:'auto'})
  }
  function hover(e){
    if(e.pointerType!=='mouse'||opening.current)return
    const target=targetFor(e)
    if(!target||target===activeTarget.current)return
    activeTarget.current=target
    focus(target,1.16)
  }
  function activate(e){
    const target=targetFor(e)
    if(!target||opening.current)return
    if(target.dataset.route==='curtains'){e.preventDefault();e.stopPropagation();setCurtainsOpen(true);return}
    e.preventDefault()
    e.stopPropagation()
    opening.current=true
    activeTarget.current=target
    const next=()=>{open(target.dataset.route,Number(target.dataset.index||0));opening.current=false;marker.current.style.opacity='0';gsap.set(room.current,{scale:1})}
    if(stopMotion()){next();return}
    focus(target,1.16)
    zoom.current?.kill()
    const r=room.current.getBoundingClientRect()
    const t=target.getBoundingClientRect()
    const x=(t.left+t.width/2-r.left)/r.width*100
    const y=(t.top+t.height/2-r.top)/r.height*100
    zoom.current=gsap.timeline({onComplete:next})
      .to(room.current,{scale:1.25,transformOrigin:x+'% '+y+'%',duration:.38,ease:'power2.out'})
      .to(room.current,{scale:1.76,duration:.54,ease:'power2.inOut'})
  }
  useEffect(()=>()=>zoom.current?.kill(),[])
  return <div ref={room} onPointerOver={hover} onPointerOut={e=>{const t=targetFor(e);if(t===activeTarget.current&&!t?.contains(e.relatedTarget))reset()}} onFocusCapture={e=>{const t=targetFor(e);if(t){activeTarget.current=t;focus(t,1.16)}}} onBlurCapture={e=>{if(!room.current?.contains(e.relatedTarget))reset()}} onClickCapture={activate} className={'room '+(A.ROOM_BG?'custom-room':'')} style={A.ROOM_BG?{backgroundImage:'url('+JSON.stringify(A.ROOM_BG)+')'}:undefined}>
    <div className="architecture" aria-hidden="true"><div className="leftwall"/><div className="backwall"/><div className="rightwall"/><div className="floor"/><div className="rug"/><div className="sconce sconce-left"/><div className="sconce sconce-right"/></div>
    {!onPlate&&<div className="beam" aria-hidden="true"/>}
    <Dust motion={!lit} onPlate={onPlate}/><span ref={marker} className="object-marker" aria-hidden="true"/>
    <div className="wall-art frames" aria-label="海报墙">{D.posters.map((p,i)=><button key={p[0]} className="frame" data-route="posters" data-index={i+1} aria-label={'放大海报 · '+p[0]} onClick={()=>open('posters',i+1)}>{!onPlate&&<Art kind={p[4]}/>}</button>)}</div>
    <Prop onPlate={onPlate} type="screen" route="project" label="查看放映项目" action={()=>open('project')} image={A.SCREEN_IMG}>
      <span className="curtain curtain-left"/><span className="curtain curtain-right"/>
    </Prop>
    <button className="projection" data-route="project" onClick={()=>open('project')} aria-label={'查看《'+project.title+'》'} key={project.title}>
      <ProjectFrame project={project}/>
    </button>
    <Prop onPlate={onPlate} type="projector" route="project" label="数字项目" action={()=>open('project')} image={A.PROJECTOR_IMG}>
      <span className="projector-reels"><i/><i/></span><span className="projector-body"/><span className="tripod"/>
    </Prop>
    <Prop onPlate={onPlate} type="cabinet" route="archive" label="打开学术档案" action={()=>open('archive')} image={A.CABINET_IMG}>
      <span className="drawer-grid">{sequence(12).map(i=><i key={i}/>)}</span>
    </Prop>
    <button className={"screen-drapes "+(curtainsOpen?"opened":"")} data-route="curtains" aria-label="拉开银幕窗帘" aria-expanded={curtainsOpen}><span/><span/></button>
    <button className="literary-books" data-route="shelf" onClick={()=>open('shelf')} aria-label="文学作品集"></button><div className="bookcase" aria-label="书架">{D.books.map((book,i)=><button key={book[0]} data-route="book" data-index={i} aria-label={book[0]+'学术批注'} title={book[0]} onClick={()=>open('book',i)}>{onPlate?null:book[0].slice(1,-1)}</button>)}</div>
    <Prop onPlate={onPlate} type="desk" route="desk" label="打开打字机" action={()=>open('desk')} image={A.TYPEWRITER_IMG}>
      <span className="desk-leg"/><span className="desktop"/><span className="lamp"/><span className="typewriter"/>
    </Prop>
    <span className="plate-clapper" aria-hidden="true"/><Prop onPlate={onPlate} type="chair" route="contact" label="场记板 · 联系我" action={()=>open('contact')} image={A.DIRECTOR_CHAIR_IMG}>
      <span className="chair-back">导演席</span><span className="chair-legs"/><span className="clapper"><i/></span>
    </Prop>
    <Prop onPlate={onPlate} type="tickets" route="ticket" label="打印 VIP 观影券" action={()=>open('ticket')}><span aria-hidden="true">ADMIT ONE</span></Prop>
    <div className="room-reels"><button onClick={()=>change(-1)} aria-label="上一卷"><ChevronLeft/></button><span>胶片 {String(index+1).padStart(2,'0')} / {String(D.projects.length).padStart(2,'0')}</span><button onClick={()=>change(1)} aria-label="下一卷"><ChevronRight/></button></div>
  </div>
}

function WorkHistory() {
  return <div className="work-history">
    {D.roles.map(job => <section className="work-entry" key={job.company}>
      <header>
        <h3>{job.company}</h3>
        {job.date && <span>{job.date}</span>}
      </header>
      <p className="job-role">{job.role}</p>
      <p>{job.summary}</p>
      {job.results && <dl className="work-results">
        {job.results.map(([name, value, note]) => <div key={name}>
          <dt>{name}</dt>
          <dd>{value}{note && <small>{note}</small>}</dd>
        </div>)}
      </dl>}
      {job.cases?.map(([title, body]) => <div className="work-case" key={title}>
        <h4>{title}</h4>
        <p>{body}</p>
      </div>)}
    </section>)}
  </div>
}

function ProfileList({items}) {
  return <dl className="profile-list">
    {items.map(([label, description]) => <div key={label}>
      <dt>{label}</dt><dd>{description}</dd>
    </div>)}
  </dl>
}

function Resume({copy,print,contact,read}) {
  return <article className="resume profile-resume">
    <header className="resume-head">
      <div>
        <h1>{D.name}</h1>
        <p className="career-focus">{D.focus}</p>
        <p className="availability">{D.availability}</p>
        <div className="resume-contacts">
          <a href={'mailto:'+D.email}>{D.email}</a><a href={'tel:'+D.phone}>{D.phone}</a>
        </div>
      </div>
      <div className="resume-actions">
        <button onClick={()=>copy(D.email+' / '+D.phone)}><Copy size={16}/>复制联系方式</button>
        <button onClick={()=>print('resume')}><Printer size={16}/>打印 / 导出 PDF</button>
        <button onClick={()=>contact('contact')}>联系我</button>
      </div>
    </header>
    <details className="cv-letter">
      <summary>个人陈述</summary>
      <Desk/>
    </details>
    <section><h2>教育经历</h2>
      {D.education.map(([date, title, desc]) => <div className="cv-row" key={date}>
        <h3>{title}<small>{date}</small></h3><p>{desc}</p>
      </div>)}
      <p className="cv-honors"><strong>荣誉奖励</strong>{D.honors}</p>
    </section>
    <section><h2>实习经历</h2><WorkHistory/></section>
    <section><h2>创作与实践</h2><ProfileList items={D.practice}/></section>
    <section><h2>个人技能</h2><ProfileList items={D.skills}/></section>
    <section className="resume-actions"><h2>文学作品</h2>
      <div className="resume-links">{D.novels.map((n,i)=><button key={n.title} onClick={()=>read('novel',i)}>{n.title} <BookOpen size={14}/></button>)}</div>
    </section>
  </article>
}

function Desk({play}) {
  const lead = D.statement[0].split('。')[0] + '。'
  const [count, setCount] = useState(() => play && !stopMotion() ? 0 : lead.length)
  useEffect(() => {
    if (count >= lead.length) return
    const timer = setTimeout(() => {
      if (count % 4 === 0) play?.('key')
      setCount(count + 1)
    }, 25)
    return () => clearTimeout(timer)
  }, [count, lead.length, play])
  return <div className="personal-letter">
    <p>
      <span className="letter-lead">
        {lead.slice(0,count)}<span className="letter-pending">{lead.slice(count)}</span>
      </span>
      {D.statement[0].slice(lead.length)}
    </p>
    {D.statement.slice(1).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
  </div>
}

const profileCards = [
  {title:'个人陈述', english:'Statement', caption:'从《Her》谈起，人与 AI 如何建立情感连接？'},
  {title:'实习与实践', english:'Experience', caption:'AI 角色扮演、情感陪伴与长对话评测'},
  {title:'个人技能', english:'Skills', caption:'模型策略、Agent、叙事与语言能力'},
]

function ProfileGallery({play}) {
  const [detail, setDetail] = useState(null)
  const [selected, setSelected] = useState(1)
  const root = useRef(null)
  const firstMount = useRef(true)
  useEffect(() => {
    if (firstMount.current) {
      firstMount.current = false
      return
    }
    const dialog = root.current.closest('dialog')
    dialog.scrollTop = 0
    const target = detail === null ? root.current.querySelectorAll('.profile-cover')[selected] : root.current.querySelector('h3')
    target?.focus({preventScroll:true})
  }, [detail, selected])
  function show(i) {
    setSelected(i)
    setDetail(i)
    play('paper')
  }
  return <div ref={root} className="profile-gallery">
    {detail === null ? <FanGallery label="关于我" items={profileCards} initial={selected} renderItem={(card,i) =>
      <button className={'profile-cover still-'+i} aria-label={card.title} onClick={()=>show(i)}>
        <span className="cover-still" aria-hidden="true"/>
        <span className="profile-legend">
          <em lang="en">{card.english}</em>
          <strong>{card.title}</strong>
          <span>{card.caption}</span>
        </span>
      </button>
    }/> : <article className={'profile-detail still-'+detail} key={detail}>
      <nav className="profile-nav" aria-label="关于我栏目">
        <button onClick={()=>setDetail(null)}><ChevronLeft size={16}/>返回封面</button>
        {profileCards.map((item,i)=><button key={item.title} aria-current={i===detail?'page':undefined} onClick={()=>show(i)}>{item.title}</button>)}
      </nav>
      <div className="profile-spread">
        <header>
          <span className="cover-still" aria-hidden="true"/>
          <em lang="en">{profileCards[detail].english}</em>
          <h3 tabIndex={-1}>{profileCards[detail].title}</h3>
          <p>{D.name} · 北京大学中文系</p>
        </header>
        <div className="profile-body">
          {detail===0 && <Desk play={play}/>}
          {detail===1 && <><WorkHistory/><h3 className="practice-title">创作与实践</h3><ProfileList items={D.practice}/></>}
          {detail===2 && <ProfileList items={D.skills}/>}
        </div>
      </div>
    </article>}
  </div>
}

function Poster({poster,play}) {
  const [flipped,setFlipped]=useState(false)
  return <button className={'poster-card '+(flipped?'flipped':'')} aria-pressed={flipped} aria-label={poster[0]+'，翻阅海报'} onClick={()=>{play('paper');setFlipped(!flipped)}}>
    <span className="poster-inner">
      <span className="poster-face" aria-hidden={flipped}><Art kind={poster[4]}/><span>{poster[1]}</span><strong>{poster[0]}</strong><small>点击翻阅手记 ↻</small></span>
      <span className="poster-face poster-back" aria-hidden={!flipped}><small>幕后手记</small><strong>{poster[0]}</strong><span>{poster[3]}</span><small>{poster[2]}</small></span>
    </span>
  </button>
}

function ProjectFrame({project}) {
  if(project.video)return <div className="video-cover"><Film size={36}/><strong>文学死了吗</strong><span>文学口播 · 点击观看</span></div>
  return project.preview ? <img className="project-frame" src={project.preview} alt="" draggable="false"/> : <Art kind={project.art}/>
}

function ProjectDetails({project,reel,change,close}) {
  const [playing,setPlaying]=useState(false)
  if(project.video)return <div className="spoken-video"><video controls playsInline preload="metadata" src={project.video}/><p>{project.body}</p></div>
  const external=project.url!=='/'
  return <>
    <div className={'project-visual '+(playing?'playing':'')}>
      {playing?<iframe src={project.url} title={project.title} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerPolicy="no-referrer" allowFullScreen/>:
        <><ProjectFrame project={project}/>{external?<button className="play-project" onClick={()=>setPlaying(true)}><Film size={18}/>在银幕内游玩</button>:<span>{project.type}</span>}</>}
    </div>
    <p>{project.body}</p>
    <div className="modal-actions">
      <div className="project-links">
        {external?<a className="ink-button" href={project.url} target="_blank" rel="noreferrer">打开原站 <ArrowUpRight size={16}/></a>:<button className="ink-button" onClick={close}>返回放映室 <ArrowUpRight size={16}/></button>}
        {playing&&<button className="text-button" onClick={()=>setPlaying(false)}>结束放映</button>}
      </div>
      <div className="reel-actions"><button onClick={()=>change(-1)} aria-label="上一卷胶片"><ArrowLeft size={17}/></button><span>{reel+1} / {D.projects.length}</span><button onClick={()=>change(1)} aria-label="下一卷胶片"><ArrowRight size={17}/></button></div>
    </div>
  </>
}

function TicketBody({serial,print}) {
  return <div className="vip-ticket"><div className="ticket-main"><Ticket size={29}/><p className="eyebrow">PRIVATE SCREENING · VIP</p><h2>私人放映室</h2><p className="ticket-name">{D.name}</p><p>{D.education[0][1]} · {D.education[0][2]}</p><p>{D.focus}</p><p>{D.email}</p><button className="ink-button" onClick={()=>print('ticket')}><Printer size={16}/>打印 / 导出 PDF</button></div><div className="ticket-stub"><span>观影编号</span><strong>{serial}</strong><i/></div></div>
}



function Cover({novel}) {
  const subtitles={'雪线':['Snowline','Distance / Memory'],'回响':['Echoes','Voice / Silence'],'沉默无声':['Unspoken','Witness / Absence'],'息吹（改编）':['Breath','Everyday / Fracture'],'夜':['Night','Window / Moon'],'城市':['The City','Rain / Reflection'],'诊所':['Clinic','Inside / Outside']}
  const words=subtitles[novel.title]
  return <div className="editorial-cover">
    <div className={'cover-image image-top '+novel.art}><Art kind={novel.art}/></div>
    <span className="cover-category">{novel.genre} · 黄柏泓作品</span>
    <strong className="cover-title">{novel.title}</strong><em className="cover-english">{words[0]}</em>
    <span className="cover-rule"/><span className="cover-subtitle">{words[1]}</span>
    <div className={'cover-image image-bottom '+novel.art}><Art kind={novel.art}/></div>
    <span className="cover-author">{D.name}</span>
  </div>
}


function FanGallery({items,renderItem,initial=0,label}) {
  const rail=useRef(null)
  const [current,setCurrent]=useState(initial)
  const drag=useRef(null)
  const dragged=useRef(false)
  const activeIndex=useRef(initial)
  const total=items.length
  function go(index,instant=false){
    const el=rail.current
    const target=el?.children[Math.max(0,Math.min(index,total-1))]
    if(!target||!el.clientWidth||!target.offsetWidth)return
    el.scrollTo({left:target.offsetLeft-(el.clientWidth-target.offsetWidth)/2,behavior:instant||stopMotion()?'instant':'smooth'})
  }
  useEffect(()=>{
    const el=rail.current
    let frame
    const update=()=>{
      if(!el.clientWidth)return
      const center=el.scrollLeft+el.clientWidth/2
      let nearest=0,distance=Infinity
      Array.from(el.children).forEach((item,i)=>{
        const delta=(item.offsetLeft+item.offsetWidth/2-center)/item.offsetWidth
        const clamped=Math.max(-2.4,Math.min(delta,2.4))
        item.style.setProperty('--fan-angle',clamped*12+'deg')
        item.style.setProperty('--fan-y',Math.min(Math.abs(delta)*20,55)+'px')
        item.style.setProperty('--fan-scale',1-Math.min(Math.abs(delta)*.075,.18))
        item.style.zIndex=String(20-Math.round(Math.abs(delta)*4))
        if(Math.abs(delta)<distance){nearest=i;distance=Math.abs(delta)}
      })
      activeIndex.current=nearest
      setCurrent(nearest)
    }
    const scroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)}
    const resize=()=>{go(activeIndex.current,true);update()}
    const wheel=e=>{
      if(Math.abs(e.deltaY)<=Math.abs(e.deltaX)||e.ctrlKey)return
      const end=el.scrollWidth-el.clientWidth
      if((e.deltaY<0&&el.scrollLeft>1)||(e.deltaY>0&&el.scrollLeft<end-1)){
        e.preventDefault()
        el.scrollLeft+=e.deltaY
      }
    }
    const observer=new ResizeObserver(resize)
    observer.observe(el)
    el.addEventListener('scroll',scroll,{passive:true})
    el.addEventListener('wheel',wheel,{passive:false})
    go(initial,true)
    update()
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);el.removeEventListener('scroll',scroll);el.removeEventListener('wheel',wheel)}
  },[total,initial])
  return <div className="fan-gallery" aria-label={label}>
    <div className="fan-rail" ref={rail} tabIndex={0} aria-label={label+'，拖动或使用左右方向键'}
      onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(current+(e.key==='ArrowRight'?1:-1))}}}
      onClickCapture={e=>{if(dragged.current){e.preventDefault();e.stopPropagation();dragged.current=false}}}
      onPointerDown={e=>{dragged.current=false;if(e.pointerType==='mouse'&&e.button===0)drag.current={x:e.clientX,left:rail.current.scrollLeft}}}
      onPointerMove={e=>{if(!drag.current||e.buttons!==1)return;const dx=drag.current.x-e.clientX;if(Math.abs(dx)>6){dragged.current=true;rail.current.classList.add('dragging');rail.current.setPointerCapture(e.pointerId)}if(dragged.current)rail.current.scrollLeft=drag.current.left+dx}}
      onPointerUp={e=>{drag.current=null;rail.current.classList.remove('dragging');if(rail.current.hasPointerCapture(e.pointerId))rail.current.releasePointerCapture(e.pointerId)}}
      onPointerCancel={()=>{drag.current=null;rail.current.classList.remove('dragging')}}>
      {items.map((item,i)=><article className="fan-item" key={item.title}>{renderItem(item,i)}</article>)}
    </div>
    <nav className="fan-controls" aria-label="切换展示作品">
      <button aria-label="上一件作品" disabled={current===0} onClick={()=>go(current-1)}><ArrowLeft size={19}/></button>
      <span aria-live="polite">{items[current]?.title} <small>{current+1} / {total}</small></span>
      <button aria-label="下一件作品" disabled={current===total-1} onClick={()=>go(current+1)}><ArrowRight size={19}/></button>
    </nav>
    <p className="fan-hint">{total>1?'拖动浏览 · 点击打开':'点击打开'}</p>
  </div>
}

function Shelf({open}) {
  const [category,setCategory]=useState('原创小说')
  const list=D.novels.map((n,index)=>({...n,index})).filter(n=>category==='原创小说'?n.genre==='小说':category==='改编小说'?n.genre==='改编小说':['散文','诗歌'].includes(n.genre))
  return <div className="collection">
    <nav className="collection-tabs">{['原创小说','改编小说','散文与诗歌'].map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</nav>
    <FanGallery key={category} label={category} items={list} initial={list.length>2?1:0}
      renderItem={n=><button className="edition" onClick={()=>open('novel',n.index)} aria-label={'阅读'+n.title}><Cover novel={n}/><span className="fan-caption">{n.caption}</span></button>}/>
  </div>
}

function Book({novel,play,back}) {
  const [opened,setOpened]=useState(false)
  const [page,setPage]=useState(0)
  const [pages,setPages]=useState([])
  const [singlePage,setSinglePage]=useState(()=>window.matchMedia('(max-width: 600px)').matches)
  const [turning,setTurning]=useState(false)
  const cover=useRef(null)
  const opening=useRef(false)
  const paper=useRef(null)
  const measure=useRef(null)
  const overlay=useRef(null)
  const gesture=useRef(null)
  const animation=useRef(null)
  const offset=useRef(0)
  useEffect(()=>{
    const media=window.matchMedia('(max-width: 600px)')
    const update=()=>setSinglePage(media.matches)
    media.addEventListener('change',update)
    return ()=>media.removeEventListener('change',update)
  },[])
  useEffect(()=>{
    const el=measure.current
    const paginate=()=>{
      const text=novel.body
      const result=[]
      let cursor=0
      while(cursor<text.length){
        let lo=1,hi=Math.min(1800,text.length-cursor),best=1
        while(lo<=hi){
          const mid=Math.floor((lo+hi)/2)
          el.textContent=text.slice(cursor,cursor+mid)
          if(el.scrollHeight<=el.clientHeight){best=mid;lo=mid+1}else hi=mid-1
        }
        const chunk=text.slice(cursor,cursor+best)
        result.push({text:chunk,start:cursor})
        cursor+=best
      }
      el.textContent=''
      setPages(result)
      const current=Math.max(0,result.findIndex((p,i)=>p.start<=offset.current&&(!result[i+1]||result[i+1].start>offset.current)))
      setPage(singlePage?current:current-current%2)
    }
    const observer=new ResizeObserver(paginate)
    observer.observe(el)
    paginate()
    return ()=>{observer.disconnect();animation.current?.kill()}
  },[novel.body,singlePage])
  function turn(direction){
    const next=page+direction*(singlePage?1:2)
    if(turning||next<0||next>=pages.length)return
    offset.current=pages[next].start
    play('paper')
    if(stopMotion()){setPage(next);return}
    setTurning(true)
    const sheet=overlay.current
    sheet.textContent=pages[page+(singlePage?0:1)]?.text||pages[page].text
    gsap.set(sheet,{autoAlpha:1,rotationY:0,transformOrigin:direction>0?'left center':'right center'})
    setPage(next)
    animation.current=gsap.to(sheet,{rotationY:direction>0?-95:95,duration:.48,ease:'power2.inOut',onComplete:()=>{gsap.set(sheet,{autoAlpha:0});setTurning(false)}})
  }
  function touchEnd(e){
    if(!gesture.current)return
    const dx=e.clientX-gesture.current.x,dy=e.clientY-gesture.current.y
    gesture.current=null
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)turn(dx<0?1:-1)
  }
  return <div className="reading-room" onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();turn(1)}if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}}}>
    <button className="back-collection" onClick={back}><ArrowLeft size={16}/>返回作品集</button>
    <div className="pagination-probe page-copy" ref={measure} aria-hidden="true"/>
    {!opened?<button ref={cover} className="edition reader-cover" onClick={()=>{if(opening.current)return;opening.current=true;play('paper');animation.current=gsap.to(cover.current,{rotationY:-105,autoAlpha:0,duration:stopMotion()?0:.5,ease:'power2.inOut',onComplete:()=>setOpened(true)})}}><Cover novel={novel}/><span className="open-instruction">点击封面翻开</span></button>:
    <div className="reading-spread" onPointerDown={e=>gesture.current={x:e.clientX,y:e.clientY}} onPointerUp={touchEnd}>
      <div className="physical-page left-page" ref={paper} tabIndex={0} aria-label="小说正文，可使用左右方向键翻页">
        <header>{novel.title} · {novel.genre}</header><div className="page-copy">{pages[page]?.text}</div><footer>{page+1}</footer>
      </div>
      {!singlePage&&<div className="physical-page right-page" tabIndex={0} aria-label="小说正文右页">
        <header>{D.name} · 作品集</header><div className="page-copy">{pages[page+1]?.text||' '}</div><footer>{page+2<=pages.length?page+2:''}</footer>
      </div>}
      <div ref={overlay} className="turning-sheet page-copy" aria-hidden="true"/>
      <button className="page-corner" onClick={()=>turn(1)} disabled={page+(singlePage?1:2)>=pages.length||turning} aria-label="翻动右下角至下一页"/>
    </div>}
    {opened&&<nav className="reader-controls" aria-label="翻页"><button onClick={()=>turn(-1)} disabled={page===0||turning}><ChevronLeft size={18}/>上一页</button><span aria-live="polite">{singlePage?`${page+1} / ${pages.length}`:`${page+1}–${Math.min(page+2,pages.length)} / ${pages.length}`}</span><button onClick={()=>turn(1)} disabled={page+(singlePage?1:2)>=pages.length||turning}>下一页<ChevronRight size={18}/></button></nav>}
  </div>
}


function FilmArchive({open,play}) {
  const [drawer,setDrawer]=useState(null)
  const [reading,setReading]=useState(null)
  const panel=useRef(null)
  const group=drawer===null?null:D.filmStudies[drawer]
  function select(i){setReading(null);setDrawer(drawer===i?null:i);play('slide')}
  useEffect(()=>{if(reading!==null)panel.current?.focus()},[reading])
  const change=direction=>{setReading(i=>Math.max(0,Math.min(group.cards.length-1,i+direction)));play('paper')}
  return <div className={"film-archive "+(group?"mobile-file-open":"")}>
    <header className="archive-intro"><span className="archive-kicker">THE CRITICAL ARCHIVE / 01—03</span><h3>在影像之间，<em>读懂未说出口的事。</em></h3><p>三个抽屉，九则影像笔记。拉开一格，从一个镜头进入一篇研究。</p></header>
    <div className="archive-layout">
      <aside className="archive-cabinet" aria-label="影像研究抽屉柜">
        <div className="cabinet-topline"><span>黄柏泓 · 影像研究</span><LibraryBig size={18}/></div>
        {D.filmStudies.map((g,i)=><div key={g.id} className={'archive-drawer '+(drawer===i?'is-open':'')}>
          <div className="drawer-cavity" aria-hidden="true"><i/><i/><i/></div>
          <button className="drawer-front" onClick={()=>select(i)} aria-expanded={drawer===i} aria-controls="archive-contents">
            <span className="drawer-number">0{i+1}</span><span className="drawer-label"><strong>{g.title}</strong><small>{g.english}</small></span><span className="drawer-handle" aria-hidden="true"/>
          </button>
        </div>)}
        <p className="cabinet-instruction">{drawer===null?'轻触黄铜把手，拉开抽屉':'再次点击把手，收起抽屉'}</p>
      </aside>
      <section id="archive-contents" className={'archive-contents '+(group?'has-files':'')} aria-label="抽屉内的研究卡片">
        {group&&<button className="mobile-archive-back" onClick={()=>{setDrawer(null);setReading(null)}}><ArrowLeft size={16}/>返回抽屉</button>}
        {!group?<div className="archive-empty"><div className="empty-folio" aria-hidden="true"><Film/><span>FIELD<br/><em>Notes.</em></span><small>CINEMA · CULTURE · CRITICISM</small></div><p>选择左侧的一个抽屉</p></div>:reading===null?<div key={group.id} className="archive-files"><header className="archive-section-head"><small>{group.kind}</small><h4>{group.subtitle}</h4></header>
          <FanGallery items={group.cards} label={group.title} renderItem={(card,i)=><button className={'study-sheet study-'+group.id} onClick={()=>{setReading(i);play('paper')}}>
            <span className="study-meta">NOTE 0{i+1} <span>{card.tag}</span></span><div className="study-art" aria-hidden="true"><i/><i/><i/><span>{['FRAME','READ','VOICE'][drawer]}<br/><em>0{i+1}</em></span></div><h3>{card.title}</h3><p>{card.point}</p><span className="study-bottom">阅读观点与原文 <ArrowUpRight size={17}/></span>
          </button>}/>
        </div>:<article ref={panel} tabIndex={-1} className="study-reading" key={group.id+'-'+reading}>
          <button className="back-collection" onClick={()=>setReading(null)}><ArrowLeft size={16}/>返回这格抽屉</button>
          <p className="archive-kicker">NOTE 0{reading+1} / {group.cards[reading].tag}</p><h3>{group.cards[reading].title}</h3>
          <section><h4>观点提炼</h4><p>{group.cards[reading].point}</p></section>
          <section className="study-quote"><h4>原文摘录</h4><blockquote>{group.cards[reading].quote}</blockquote></section>
          <footer className="study-source"><span>黄柏泓 · {group.kind}</span><cite>《{group.source}》</cite><small>{group.cards[reading].chapter}</small></footer>
          <nav className="study-paging" aria-label="切换研究笔记"><button disabled={reading===0} onClick={()=>change(-1)}><ArrowLeft size={16}/>上一篇</button><span>{reading+1} / {group.cards.length}</span><button disabled={reading===group.cards.length-1} onClick={()=>change(1)}>下一篇<ArrowRight size={16}/></button></nav>
        </article>}
      </section>
    </div>
    <footer className="archive-other"><span>还想了解更多？</span><button onClick={()=>open('archive')}>教育与学术档案 <ArrowUpRight size={15}/></button></footer>
  </div>
}

function ObjectGallery({selection,open,copy,print,serial,play}) {
  const [detail,setDetail]=useState(null)
  const {type,index=0}=selection
  let cards=[]
  if(type==='project')cards=D.projects.map((p,i)=>({title:p.title,label:p.type,body:p.body,visual:<ProjectFrame project={p}/>,action:()=>open('project',i)}))
  if(type==='desk')return <ProfileGallery play={play}/>
  if(type==='book')cards=D.books.map(([t,a,b])=>({title:t,label:a,body:b,content:<><h3>{t}</h3><p>{b}</p></>}))
  if(type==='posters')cards=D.posters.map((p,i)=>({title:p[0],label:p[1],body:p[2],visual:<Art kind={p[4]}/>,action:()=>open('posters',i+1)}))
  if(type==='contact'||type==='ticket')cards=[
    {title:'邮箱',label:'联系',body:D.email,content:<><a href={'mailto:'+D.email}>{D.email}</a><button className="ink-button" onClick={()=>copy(D.email)}><Copy size={16}/>复制邮箱</button></>},
    {title:'电话',label:'联系',body:D.phone,content:<><a href={'tel:'+D.phone}>{D.phone}</a><button className="ink-button" onClick={()=>copy(D.phone)}><Copy size={16}/>复制电话</button></>},
    {title:'完整简历',label:'打印与保存',body:D.focus,content:<Resume copy={copy} print={print} contact={open} read={open}/>},
    {title:'VIP 观影券',label:'打印与保存',body:'领取带有专属观影编号的简历摘要',content:<TicketBody serial={serial} print={print}/>}
  ]

  if(type==='archive')return <FilmArchive open={open} play={play}/>
  const initial=type==='ticket'?3:type==='posters'?Math.max(0,index-1):type==='book'?index:cards.length>2?1:0
  if(detail!==null)return <div className="gallery-detail"><button className="back-collection" onClick={()=>setDetail(null)}><ArrowLeft size={16}/>返回{galleryTitle(type)}</button><h3>{cards[detail].title}</h3>{cards[detail].content}</div>
  return <FanGallery label={galleryTitle(type)} items={cards} initial={initial} renderItem={(card,i)=>
    <button className={'display-sheet sheet-'+type+' tone-'+i} onClick={()=>card.action?card.action():setDetail(i)}>
      <span className="sheet-category">{card.label}</span>
      <h3>{card.title}</h3>
      <div className={'sheet-art '+(!card.visual?'sheet-typography':'')}>{card.visual||<><span>{['Archive','Notes','Collected','Edition'][i%4]}</span><em>{galleryTitle(type)}</em><i/></>}</div>
      <p>{card.body}</p>
      <span className="sheet-footer">{D.name}<ArrowUpRight size={16}/></span>
    </button>}/>
}

function galleryTitle(type){
  return {project:'数字项目',archive:'影像研究档案',book:'阅读批注',desk:'关于我',posters:'幕后手记',contact:'联系与简历',ticket:'联系与简历'}[type]
}

function Entrance({done}) {
  const stage=useRef(null)
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.timeline({onComplete:done})
        .fromTo('.entrance-title',{opacity:0,y:14},{opacity:1,y:0,duration:.6})
        .to('.entrance-door.left',{rotationY:-105,duration:1.4,ease:'power2.inOut'},.8)
        .to('.entrance-door.right',{rotationY:105,duration:1.4,ease:'power2.inOut'},.8)
        .to('.entrance-title',{opacity:0,duration:.4},.8)
        .fromTo('.entrance-room',{scale:.83},{scale:1.1,duration:1.6,ease:'power2.inOut'},.9)
        .to(stage.current,{opacity:0,duration:.45},2.25)
    },stage)
    return ()=>ctx.revert()
  },[])
  return <div className="entrance" ref={stage}><div className="entrance-room" style={{backgroundImage:'url('+D.images.ROOM_BG+')'}}/><div className="entrance-door left"/><div className="entrance-door right"/><div className="entrance-title"><small>{D.name} · 私人放映室</small><h1>Private<br/><em>Screening.</em></h1></div><button onClick={done}>跳过入场 <ArrowRight size={16}/></button></div>
}

function App() {
  const [entering,setEntering]=useState(()=>!stopMotion() && !['#about','#resume'].includes(location.hash))
  const [lit,setLit]=useState(()=>location.hash==='#resume')
  const [reel,setReel]=useState(0)
  const [modal,setModal]=useState(()=>location.hash==='#about' ? {type:'gallery',index:{type:'desk'}} : null)
  const [toast,setToast]=useState('')
  const [clap,setClap]=useState(false)
  const [printMode,setPrintMode]=useState('resume')
  const [serial]=useState(()=>('VIP-'+crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().padStart(7,'0')))
  const dialog=useRef(null)
  const toastTimer=useRef(null)
  const clapTimer=useRef(null)
  const previousFocus=useRef(null)
  const sound=useSound()
  const project=D.projects[reel]
  const active=Boolean(modal)

  function explore(type,index=0){if(type==='shelf')open(type);else open('gallery',{type,index})}
  function change(direction){setReel(r=>(r+direction+D.projects.length)%D.projects.length);sound.play('film')}
  function open(type,index=0){
    if(type==='project')setReel(index)
    if(!active) previousFocus.current=document.activeElement
    if(type==='contact'||(type==='gallery'&&index.type==='contact')){
      setClap(true)
      clearTimeout(clapTimer.current)
      clapTimer.current=setTimeout(()=>{setClap(false);setModal({type,index})},stopMotion()?0:250)
    }else setModal({type,index})
    sound.play(({contact:'clap',archive:'slide',book:'slide',desk:'key',project:'film'})[type==='gallery'?index.type:type]||'paper')
  }
  useEffect(()=>{
    if(!active)return
    dialog.current.showModal()
    const old=document.body.style.overflow
    document.body.style.overflow='hidden'
    return ()=>{document.body.style.overflow=old;dialog.current?.close();previousFocus.current?.focus()}
  },[active])
  useEffect(()=>{
    if(active){dialog.current.scrollTop=0;dialog.current.querySelector('.modal-close')?.focus()}
  },[modal,active])
  useEffect(()=>()=>{clearTimeout(toastTimer.current);clearTimeout(clapTimer.current)},[])
  async function copy(value){
    clearTimeout(toastTimer.current)
    try {
      if(navigator.clipboard) await navigator.clipboard.writeText(value)
      else {
        const field=document.createElement('textarea')
        field.value=value
        const parent=dialog.current?.open?dialog.current:document.body
        parent.append(field)
        field.select()
        const copied=document.execCommand('copy')
        field.remove()
        if(!copied) throw Error('Clipboard unavailable')
      }
      setToast('已复制到剪贴板')
    }catch{setToast('复制失败，可以直接选中联系方式复制')}
    toastTimer.current=setTimeout(()=>setToast(''),2700)
  }
  useEffect(() => {
    const hash = modal?.index?.type === 'desk' ? '#about' : lit ? '#resume' : ''
    if (location.hash !== hash) history.replaceState(null, '', location.pathname + location.search + hash)
  }, [lit, modal])

  function switchLight(next) {
    setLit(next)
    window.scrollTo({top:0,behavior:'instant'})
  }
  useEffect(()=>{
    const resetPrint=()=>setPrintMode('resume')
    window.addEventListener('afterprint',resetPrint)
    return ()=>window.removeEventListener('afterprint',resetPrint)
  },[])
  function print(mode){
    setPrintMode(mode)
    requestAnimationFrame(()=>requestAnimationFrame(()=>window.print()))
  }
  const kind=modal?.type
  const novel=D.novels[modal?.index??0]
  const book=D.books[modal?.index??0]
  const modalTitle={project:project.title,archive:'学术档案',book:book?.[0],desk:'个人陈述',posters:'幕后手记',contact:'联系方式',ticket:'VIP 观影券',novel:novel?.title,shelf:'文学作品集',gallery:galleryTitle(modal?.index?.type)}[kind]
  return <div className={'app '+(lit?'lit ':'')+(clap?'clapping':'')}>
    {entering&&<Entrance done={()=>setEntering(false)}/>}
    <header className="topbar"><a className="brand" href="#top" onClick={()=>switchLight(false)}><span className="brand-icon"><Film size={20}/></span><span className="brand-name">私人放映室<small>Private <em>Screening.</em></small></span></a>
      <div className="controls flex items-center"><button onClick={sound.toggle} aria-pressed={sound.enabled} aria-label={sound.enabled?'关闭环境音':'开启环境音'}>{sound.enabled?<Volume2 size={17}/>:<Radio size={17}/>}<span>{sound.enabled?'环境音开':'环境音关'}</span></button><button className="about-shortcut" onClick={()=>explore('desk')}>关于我</button><button className="light-switch" onClick={()=>switchLight(!lit)} aria-pressed={lit}>{lit?<Moon size={17}/>:<Sun size={17}/>}<span>{lit?'返回放映室':'阅览简历'}</span></button></div>
    </header>
    <main id="top">
      <div hidden={lit} inert={lit||undefined} className="screening">
        <div className="theater"><div><div className="room-wrap" tabIndex={0} aria-label="可横向滚动的放映室场景"><Room project={project} index={reel} open={explore} change={change} lit={lit}/></div><p className="swipe-note">左右滑动探索房间 <ArrowRight size={13}/></p></div>
</div>
        <footer><span>私人放映室 · {D.name}</span><button onClick={()=>switchLight(true)}>阅览简历 <ArrowUpRight size={13}/></button></footer>
      </div>
      {lit&&<div className="resume-view"><Resume copy={copy} print={print} contact={open} read={open}/></div>}
    </main>
    <dialog ref={dialog} className={'modal '+(kind||'')+(modal?.index?.type==='desk'?' profile-modal':'')} aria-labelledby="modal-title" onCancel={e=>{e.preventDefault();setModal(null)}} onClick={e=>{if(e.target===dialog.current){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)setModal(null)}}}>
      {active&&<><div className="modal-top"><div><p className="eyebrow">{modal.index?.type==='desk' ? D.name + ' · 私人放映室' : '私人放映室'}</p><h2 id="modal-title">{modalTitle}</h2></div><button className="modal-close" onClick={()=>setModal(null)} aria-label="关闭"><X size={22}/></button></div><div className="modal-content">
      {kind==='gallery'&&<ObjectGallery key={modal.index.type} selection={modal.index} open={open} copy={copy} print={print} serial={serial} play={sound.play}/>}
      {kind==='project'&&<><button className="back-collection" onClick={()=>explore('project')}><ArrowLeft size={16}/>返回数字项目</button><ProjectDetails key={project.title} project={project} reel={reel} change={change} close={()=>setModal(null)}/></>}
      {kind==='archive'&&<div className="loan-card"><h3>教育经历</h3><ol className="timeline">{D.education.map(([date,title,desc])=><li key={date}><small>{date}</small><h4>{title}</h4><p>{desc}</p></li>)}</ol><h3>学术专题</h3><h4>{D.paper.title}</h4><p className="rubric">选题提要 · 展示草稿</p><p>{D.paper.abstract}</p><ol className="argument">{D.paper.map.map(t=><li key={t}>{t}</li>)}</ol><h3>书架批注</h3><div className="tabs">{D.books.map((b,i)=><button key={b[0]} onClick={()=>open('book',i)}>{b[0]}</button>)}</div></div>}
      {kind==='book'&&<><p className="rubric">{book[1]} · 阅读批注</p><p>{book[2]}</p><button className="text-button" onClick={()=>open('archive')}><ArrowLeft size={16}/>返回学术档案</button></>}
      {kind==='desk'&&<Desk play={sound.play}/>}
      {kind==='posters'&&(modal.index===0?<div className="posters-grid">{D.posters.map(p=><Poster key={p[0]} poster={p} play={sound.play}/>)}</div>:<div className="poster-selected"><Poster key={modal.index} poster={D.posters[modal.index-1]} play={sound.play}/><button className="text-button" onClick={()=>explore('posters')}><ArrowLeft size={16}/>查看全部海报</button></div>)}
      {kind==='contact'&&<div className="contact-lines"><span className="contact-name">{D.name}</span><div><a href={'mailto:'+D.email}>{D.email}</a><button onClick={()=>copy(D.email)}><Copy size={16}/>复制邮箱</button></div><div><a href={'tel:'+D.phone}>{D.phone}</a><button onClick={()=>copy(D.phone)}><Copy size={16}/>复制电话</button></div>{D.wechatQr?<figure><img alt="微信二维码" src={D.wechatQr}/><figcaption>微信</figcaption></figure>:<p className="muted">微信二维码待补充</p>}<button className="ink-button" onClick={()=>open('ticket')}><Ticket size={16}/>领取观影券</button></div>}
      {kind==='ticket'&&<TicketBody serial={serial} print={print}/>}
      {kind==='shelf'&&<Shelf open={open}/>}
      {kind==='novel'&&<Book key={novel.title} novel={novel} play={sound.play} back={()=>open('shelf')}/>}
      </div><div role="status" className="modal-toast">{toast}</div></>}
    </dialog>
    {!active&&toast&&<div role="status" className="toast">{toast}</div>}
    <div className="print-only" aria-hidden="true">{printMode==='resume'?<Resume copy={copy} print={print} contact={open} read={open}/>:<TicketBody serial={serial} print={print}/>}</div>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>)
