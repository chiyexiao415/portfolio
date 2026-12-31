/* ============ 作品集内容 ============ */
const TRACK = document.documentElement.dataset.track === "marketing" ? "marketing" : "game";
const DATA = {
  profile: {
    en: "CHARACTER",
    title: "角色档案",
    html: `
      <div class="resume-layout">
        <aside class="resume-side">
          <figure class="resume-photo"><img src="assets/me/photo.jpg" alt="陈宇萱" /></figure>
          <h3 class="resume-name">陈宇萱</h3>
          <p class="resume-tagline">2024 级 · 金融工程 / 内容营销</p>
          <div class="resume-facts">
            <div><span>学校</span><b>广东工业大学</b></div>
            <div><span>专业</span><b>金融工程</b></div>
            <div><span>电话</span><b>19066712893</b></div>
            <div><span>邮箱</span><b>2825641638@qq.com</b></div>
            <div><span>毕业</span><b>2028.06</b></div>
          </div>
          <div class="resume-strength"><b>核心优势</b>内容营销、活动策划、数据运营、AIGC 创作</div>
          <a class="resume-link" href="assets/resume.pdf" target="_blank" rel="noopener noreferrer" data-track-only="game">查看完整简历 PDF →</a>
          <a class="resume-link" href="assets/resume-nogame.pdf" target="_blank" rel="noopener noreferrer" data-track-only="marketing">查看单页简历 PDF →</a>
        </aside>

        <div class="resume-main">
          <section class="resume-sec">
            <header class="resume-sec-head"><h3>教育背景</h3><em>EDUCATION</em></header>
            <div class="resume-item">
              <div class="resume-date">2024.09 — 2028.06</div>
              <div>
                <h4>广东工业大学 · 金融工程 · 本科</h4>
                <p>主修计量经济学、金融数据分析、量化投资、风险管理；具备数据复盘分析能力，可迁移至内容、活动数据分析。</p>
                <p>技能：MATLAB、Python、Excel；CET-6（524），计算机二级。</p>
              </div>
            </div>
          </section>

          <section class="resume-sec">
            <header class="resume-sec-head"><h3>关于我</h3><em>ABOUT</em></header>
            <div class="resume-item" data-track-only="game">
              <div class="resume-date">兴趣</div>
              <div>
                <h4>玩了十年游戏，也一直在做内容</h4>
                <p>深度游戏爱好者，覆盖 PC / 手游 / 主机，熟悉 MMO、竞技、剧情类游戏。<strong>独立运营抖音 cos 账号</strong>，全流程自主产出内容，<strong>累计曝光 5w+，点赞收藏 5k+</strong>。</p>
                <p>熟悉 B 站、抖音、小红书平台调性，对内容热点、用户反馈感知敏锐，擅长把爱好转化为落地内容。</p>
              </div>
            </div>
            <div class="resume-item" data-track-only="marketing">
              <div class="resume-date">方向</div>
              <div>
                <h4>一直在做内容，也一直在看数据</h4>
                <p><strong>独立运营内容账号</strong>，选题、拍摄、剪辑、发布与复盘全流程自主完成，<strong>累计曝光 5w+，互动量 5k+</strong>。</p>
                <p>熟悉 B 站、抖音、小红书的分发逻辑与话题周期，能把用户反馈翻译成内容与活动需求；做官方号时习惯用数据决定下一条内容做什么。</p>
              </div>
            </div>
          </section>

          <section class="resume-sec">
            <header class="resume-sec-head"><h3>个人技能</h3><em>SKILLS</em></header>
            <div class="resume-item">
              <div class="resume-date">能力</div>
              <div>
                <ul class="resume-list">
                  <li><b>内容营销：</b>选题、预热稿、商品图与 KV，官网、公众号、<span data-track-only="game">网易大神</span><span data-track-only="marketing">官方社区</span>、抖音多平台发布。</li>
                  <li><b>达人合作：</b><span data-track-only="game">游戏直播博主、coser 建联，参与 KOC 活动框架和激励机制调整。</span><span data-track-only="marketing">内容博主、垂类创作者建联，参与 KOC 活动框架和激励机制调整。</span></li>
                  <li><b>数据运营：</b>多源数据清洗、判定口径沉淀成 SOP，会用 Excel 模板和脚本处理重复工作。</li>
                  <li><b>工具：</b>Claude、ChatGPT、Kimi、Codex、豆包、即梦、剪映、Python、MATLAB、Excel。</li>
                </ul>
              </div>
            </div>
          </section>

          <section class="resume-sec" data-track-only="game">
            <header class="resume-sec-head"><h3>简历</h3><em>RESUME</em></header>
            <a class="resume-figure" href="assets/resume.pdf" target="_blank" rel="noopener noreferrer">
              <img src="assets/previews/resume.webp?v=2026-12" data-original-src="assets/resume.png" alt="陈宇萱简历（两页）" width="1600" height="4544" loading="lazy" decoding="async" />
            </a>
            <p class="resume-caption">点击图片可查看原始 PDF，也可以 <a href="assets/resume.pdf" download="陈宇萱-简历.pdf">下载简历</a></p>
          </section>

          <section class="resume-sec" data-track-only="marketing">
            <header class="resume-sec-head"><h3>简历</h3><em>RESUME</em></header>
            <a class="resume-figure" href="assets/resume-nogame.pdf" target="_blank" rel="noopener noreferrer">
              <img src="assets/previews/resume-nogame.webp?v=2026-12" data-original-src="assets/resume-nogame.png" alt="陈宇萱简历（单页）" width="1600" height="2263" loading="lazy" decoding="async" />
            </a>
            <p class="resume-caption">点击图片可查看原始 PDF，也可以 <a href="assets/resume-nogame.pdf" download="陈宇萱-简历.pdf">下载简历</a></p>
          </section>
        </div>
      </div>
    `,
  },

  games: {
    en: "GAME EXPERIENCE",
    title: "游戏经历",
    html: `
      <div class="games-intro">
        <p>按品类整理，每个品类挑有代表性的几款放进表格，其余收在「其他玩过」。截图都是游戏内真实记录，点开可以放大看。</p>
        <div class="games-overview">
          <div><b>1 万小时+</b><span>累计游戏时长</span></div>
          <div><b>7 类</b><span>游戏品类</span></div>
          <div><b>12 张</b><span>游戏内截图</span></div>
        </div>
      </div>

      <section class="games-section">
        <header class="games-heading">
          <div class="games-title-row">
            <span class="games-index">01</span>
            <div class="games-title-main">
              <h3>ARPG <span>&amp; 动作</span></h3>
              <p>魂类、动作冒险与二次元动作</p>
            </div>
          </div>
          <div class="games-totals"><span class="games-badge games-badge-inline">时长取自游戏内记录</span></div>
        </header>

        <div class="games-table" role="table" aria-label="ARPG 游戏经历">
          <div class="games-row games-table-head" role="row"><span role="columnheader">游戏</span><span role="columnheader">角色 / 进度</span><span role="columnheader">游戏时长</span></div>
          <div class="games-row" role="row"><strong role="cell">原神</strong><span role="cell">冒险等阶 58 · 世界等级 8 · 成就 769</span><span role="cell">600h+</span></div>
          <div class="games-row" role="row"><strong role="cell">永劫无间</strong><span role="cell">Lv.238</span><span role="cell">590h+</span></div>
          <div class="games-row" role="row"><strong role="cell">黑神话：悟空</strong><span role="cell">国产动作冒险</span><span role="cell">94h+</span></div>
          <div class="games-row" role="row"><strong role="cell">赛博朋克 2077</strong><span role="cell">开放世界 RPG</span><span role="cell">91h+</span></div>
          <div class="games-row" role="row"><strong role="cell">鸣潮</strong><span role="cell">开放世界动作</span><span role="cell">90h+</span></div>
        </div>

        <div class="games-gallery games-gallery-3" aria-label="游戏截图">
          <figure class="game-shot game-shot-wide">
            <a href="assets/game-wukong.jpg" data-shot><img src="assets/previews/game-wukong.webp" data-original-src="assets/game-wukong.jpg" alt="黑神话悟空与赛博朋克2077游戏时长" width="1200" height="506" loading="eager" decoding="async" /></a>
            <figcaption>黑神话：悟空 94.4h ｜ 赛博朋克 2077 91.7h</figcaption>
          </figure>
          <figure class="game-shot">
            <a href="assets/game-naraka.jpg" data-shot><img src="assets/previews/game-naraka.webp" data-original-src="assets/game-naraka.jpg" alt="永劫无间账号数据" width="1000" height="1227" loading="lazy" decoding="async" /></a>
            <figcaption>永劫无间 · Lv.238 · 591 小时</figcaption>
          </figure>
          <figure class="game-shot">
            <a href="assets/game-genshin.png" data-shot><img src="assets/previews/game-genshin.webp" data-original-src="assets/game-genshin.png" alt="原神角色展柜" width="1000" height="620" loading="lazy" decoding="async" /></a>
            <figcaption>原神 · 冒险等阶 58 · 多名 90 级角色</figcaption>
          </figure>
        </div>

        <div class="games-more">
          <span class="games-kicker">ALSO PLAYED / 其他玩过</span>
          <div class="tags"><span class="tag">塞尔达传说</span><span class="tag">古墓丽影</span><span class="tag">艾尔登法环</span><span class="tag">只狼</span></div>
        </div>

        <div class="games-reflection">
          <span class="games-kicker">PLAYER'S NOTE</span>
          <h4>关于 ARPG</h4>
          <p>ARPG 的魅力，根植于<strong>战斗反馈与角色养成</strong>的内在循环。玩家持续投入的动力，来源于在反复挑战、刷取试错的过程里收获变强的成就感，以及在技能博弈、连招闪避带来利落的即时打击感，同时，装备、天赋、BD 体系也给玩家留出充足的探索空间~</p>
        </div>
      </section>

      <section class="games-section tone-ember">
        <header class="games-heading">
          <div class="games-title-row">
            <span class="games-index">02</span>
            <div class="games-title-main">
              <h3>COMPETITIVE <span>&amp; 派对</span></h3>
              <p>竞技对抗与多人派对</p>
            </div>
          </div>
          <div class="games-totals"><span>竞技累计时长 <strong>5000h+</strong></span><span>竞技累计充值 <strong>约 7500 元</strong></span><span class="games-badge">段位为历史最高</span></div>
        </header>

        <div class="games-table" role="table" aria-label="竞技游戏经历">
          <div class="games-row games-table-head" role="row"><span role="columnheader">游戏</span><span role="columnheader">段位 / 经历</span><span role="columnheader">游戏时长</span></div>
          <div class="games-row" role="row"><strong role="cell">王者荣耀</strong><span role="cell">荣耀王者</span><span role="cell">1000h+</span></div>
          <div class="games-row" role="row"><strong role="cell">第五人格</strong><span role="cell">五阶</span><span role="cell">1000h+</span></div>
          <div class="games-row" role="row"><strong role="cell">蛋仔派对</strong><span role="cell">超级凤凰蛋</span><span role="cell">200h+</span></div>
        </div>

        <div class="games-gallery" aria-label="竞技游戏截图">
          <figure class="game-shot">
            <a href="assets/game-wangzhe.jpg" data-shot><img src="assets/previews/game-wangzhe.webp" data-original-src="assets/game-wangzhe.jpg" alt="王者荣耀账号数据" width="840" height="386" loading="lazy" decoding="async" /></a>
            <figcaption>王者荣耀 · 账号数据</figcaption>
          </figure>
          <figure class="game-shot">
            <a href="assets/game-jinchanchan.jpg" data-shot><img src="assets/previews/game-jinchanchan.webp" data-original-src="assets/game-jinchanchan.jpg" alt="金铲铲之战对局结算画面" width="1000" height="459" loading="lazy" decoding="async" /></a>
            <figcaption>金铲铲之战 · 标准排位第 1 名</figcaption>
          </figure>
        </div>

        <div class="games-more">
          <span class="games-kicker">ALSO PLAYED / 其他玩过</span>
          <div class="tags">
            <span class="tag">黎明杀机</span>
            <span class="tag">决战平安京</span>
            <span class="tag">金铲铲 / 云顶</span>
            <span class="tag">糖豆人</span>
            <span class="tag">猛兽派对</span>
            <span class="tag">人类一败涂地</span>
            <span class="tag">太空杀</span>
            <span class="tag">鹅鸭杀</span>
            <span class="tag">猫和老鼠</span>
            <span class="tag">恐鬼症</span>
            <span class="tag">超级动物大逃杀</span>
            <span class="tag">Liar's Bar</span>
          </div>
        </div>

        <div class="games-reflection">
          <span class="games-kicker">PLAYER'S NOTE</span>
          <h4>关于竞技 / 派对</h4>
          <p>竞技类最直接的反馈来自胜负和段位，玩家会在一次次对局里把操作、意识和心态磨出来。非对称对抗和 MOBA 的节奏完全不一样：前者靠<strong>信息差和心理博弈</strong>，后者靠<strong>资源分配和团战决策</strong>；派对类则把门槛压下来，用随机性和社交把一局游戏变成一次多人聚会。</p>
        </div>
      </section>

      <section class="games-section">
        <header class="games-heading">
          <div class="games-title-row">
            <span class="games-index">03</span>
            <div class="games-title-main">
              <h3>MMO <span>&amp; 江湖</span></h3>
              <p>武侠世界里的剧情、门派与帮派玩法</p>
            </div>
          </div>
          <div class="games-totals"><span>MMO 累计时长 <strong>2000h+</strong></span><span>MMO 累计充值 <strong>3000 元+</strong></span><span class="games-badge">以下为其中 4 款</span></div>
        </header>

        <div class="games-table" role="table" aria-label="MMO 游戏经历">
          <div class="games-row games-table-head" role="row"><span role="columnheader">游戏</span><span role="columnheader">角色 / 经历</span><span role="columnheader">游戏时长</span></div>
          <div class="games-row" role="row"><strong role="cell">燕云十六声</strong><span role="cell">天泉 · 金风细雨楼 · 星华</span><span role="cell">790h+</span></div>
          <div class="games-row" role="row"><strong role="cell">大唐无双</strong><span role="cell">50 级 · 经典服 凌云寨 ｜ 黄金服 百花蛊</span><span role="cell">200h+</span></div>
          <div class="games-row" role="row"><strong role="cell">逆水寒</strong><span role="cell">姑苏绮罗 · 碎梦 · 65 级</span><span role="cell">100h+</span></div>
          <div class="games-row" role="row"><strong role="cell">一梦江湖</strong><span role="cell">云梦 · 60 级</span><span role="cell">100h+</span></div>
        </div>

        <div class="games-gallery" aria-label="游戏截图">
          <figure class="game-shot">
            <a href="assets/game-nishuihan.jpg" data-shot><img src="assets/previews/game-nishuihan.webp" data-original-src="assets/game-nishuihan.jpg" alt="逆水寒角色界面" width="840" height="322" loading="lazy" decoding="async" /></a>
            <figcaption>逆水寒 · 姑苏绮罗 碎梦 65 级</figcaption>
          </figure>
          <figure class="game-shot">
            <a href="assets/game-yanyun.jpg" data-shot><img src="assets/previews/game-yanyun.webp" data-original-src="assets/game-yanyun.jpg" alt="燕云十六声角色数据" width="750" height="532" loading="lazy" decoding="async" /></a>
            <figcaption>燕云十六声 · 天泉 金风细雨楼 星华 · 797.1h</figcaption>
          </figure>
        </div>

        <div class="games-more">
          <span class="games-kicker">ALSO PLAYED / 其他玩过</span>
          <div class="tags"><span class="tag">梦幻西游</span><span class="tag">魔兽世界</span></div>
        </div>

        <div class="games-reflection">
          <span class="games-kicker">PLAYER'S NOTE</span>
          <h4>关于 MMO</h4>
          <p>在我看来，<strong>MMO 的核心根基是社交</strong>。完整的剧情与充满烟火气的江湖世界观，撑起了玩家的代入感，门派战斗则带来酣畅直接的对抗爽感。副本、帮战、门派角逐这些玩法，不只是数值成长的途径，更是承载玩家协作、博弈与冲突的舞台，让玩家在并肩闯荡、交锋对抗的过程里建立长久羁绊，而不是陷入单调的刷数值循环。</p>
        </div>
      </section>

      <section class="games-section tone-ember">
        <header class="games-heading">
          <div class="games-title-row">
            <span class="games-index">04</span>
            <div class="games-title-main">
              <h3>FPS <span>&amp; 射击</span></h3>
              <p>战术射击与多人竞技</p>
            </div>
          </div>
        </header>

        <div class="games-table" role="table" aria-label="射击游戏经历">
          <div class="games-row games-table-head" role="row"><span role="columnheader">游戏</span><span role="columnheader">段位 / 经历</span><span role="columnheader">游戏时长</span></div>
          <div class="games-row" role="row"><strong role="cell">无畏契约</strong><span role="cell">黄金 I · Lv.111</span><span role="cell">220h+</span></div>
          <div class="games-row" role="row"><strong role="cell">和平精英</strong><span role="cell">战术竞技</span><span role="cell">200h+</span></div>
          <div class="games-row" role="row"><strong role="cell">CS2</strong><span role="cell">白银精英</span><span role="cell">130h+</span></div>
        </div>

        <div class="games-gallery" aria-label="射击游戏截图">
          <figure class="game-shot">
            <a href="assets/game-valorant.jpg" data-shot><img src="assets/previews/game-valorant.webp" data-original-src="assets/game-valorant.jpg" alt="无畏契约账号数据" width="1000" height="1489" loading="lazy" decoding="async" /></a>
            <figcaption>无畏契约 · 账号数据</figcaption>
          </figure>
          <figure class="game-shot">
            <a href="assets/game-cs2.jpg" data-shot><img src="assets/previews/game-cs2.webp" data-original-src="assets/game-cs2.jpg" alt="CS2 游戏时长 136.2 小时" width="840" height="162" loading="lazy" decoding="async" /></a>
            <figcaption>CS2 · 136.2h</figcaption>
          </figure>
        </div>

        <div class="games-more">
          <span class="games-kicker">ALSO PLAYED / 其他玩过</span>
          <div class="tags"><span class="tag">三角洲行动（100h+）</span><span class="tag">Apex 英雄</span></div>
        </div>

        <div class="games-reflection">
          <span class="games-kicker">PLAYER'S NOTE</span>
          <h4>关于 FPS / 射击</h4>
          <p>射击游戏吸引我的不只是瞄准和反应，也有<strong>搜集信息、判断位置和与队友配合</strong>的过程。CS2 和无畏契约里，一次报点、道具使用或站位选择都可能影响整局；在和平精英和三角洲行动里，地形、路线和物资也让每一场对局有不同的节奏。</p>
        </div>
      </section>

      <section class="games-section tone-violet">
        <header class="games-heading">
          <div class="games-title-row">
            <span class="games-index">05</span>
            <div class="games-title-main">
              <h3>OTOME <span>&amp; 女性向</span></h3>
              <p>乙女恋爱与换装养成</p>
            </div>
          </div>
          <div class="games-totals"><span class="games-badge games-badge-inline">以下为其中 3 款</span></div>
        </header>

        <div class="games-table" role="table" aria-label="女性向游戏经历">
          <div class="games-row games-table-head" role="row"><span role="columnheader">游戏</span><span role="columnheader">类型 / 经历</span><span role="columnheader">游戏时长</span></div>
          <div class="games-row" role="row"><strong role="cell">代号鸢</strong><span role="cell">三国群像 · 乙女</span><span role="cell">300h+</span></div>
          <div class="games-row" role="row"><strong role="cell">奇迹暖暖</strong><span role="cell">换装养成</span><span role="cell">200h+</span></div>
          <div class="games-row" role="row"><strong role="cell">世界之外</strong><span role="cell">无限流恋爱</span><span role="cell">50h+</span></div>
        </div>

        <div class="games-gallery" aria-label="女性向游戏截图">
          <figure class="game-shot">
            <a href="assets/game-shijie.jpg" data-shot><img src="assets/previews/game-shijie.webp" data-original-src="assets/game-shijie.jpg" alt="世界之外个人界面" width="1000" height="462" loading="lazy" decoding="async" /></a>
            <figcaption>世界之外 · 个人界面</figcaption>
          </figure>
        </div>

        <div class="games-more">
          <span class="games-kicker">ALSO PLAYED / 其他玩过</span>
          <div class="tags">
            <span class="tag">无限暖暖（100h+）</span>
            <span class="tag">恋与制作人（100h+）</span>
            <span class="tag">闪耀暖暖</span>
            <span class="tag">光与夜之恋</span>
            <span class="tag">未定事件簿</span>
            <span class="tag">魔鬼恋人</span>
            <span class="tag">失忆症</span>
          </div>
        </div>

        <div class="games-reflection">
          <span class="games-kicker">PLAYER'S NOTE</span>
          <h4>关于女性向 / 乙女</h4>
          <p>女性向游戏的核心吸引力，根植于细腻的人物塑造与长线叙事框架。角色人设、剧情走向、分镜文案是它最主要的表达载体，卡牌养成、解谜、战斗等玩法，更多作为叙事的配套循环，承接剧情更新节奏。我更偏向以旁观者视角去品读故事脉络，观察它如何通过角色关系、剧情抉择搭建情绪钩子，研究<strong>卡池、活动与叙事联动</strong>的留存设计。它的驱动力并不来自操作或者数值碾压，而是依靠持续的故事更新、角色魅力，维系玩家长期的关注与期待。</p>
        </div>
      </section>

      <section class="games-section tone-violet">
        <header class="games-heading">
          <div class="games-title-row">
            <span class="games-index">06</span>
            <div class="games-title-main">
              <h3>NARRATIVE <span>&amp; 剧情向</span></h3>
              <p>视觉小说、推理与互动叙事</p>
            </div>
          </div>
          <div class="games-totals"><span class="games-badge games-badge-inline">时长与进度取自游戏内记录</span></div>
        </header>

        <div class="games-table" role="table" aria-label="剧情向游戏经历">
          <div class="games-row games-table-head" role="row"><span role="columnheader">游戏</span><span role="columnheader">通关 / 进度</span><span role="columnheader">游戏时长</span></div>
          <div class="games-row" role="row"><strong role="cell">女神异闻录 5 皇家版</strong><span role="cell">全成就</span><span role="cell">100h+</span></div>
          <div class="games-row" role="row"><strong role="cell">百日战纪</strong><span role="cell">已通关</span><span role="cell">79h+</span></div>
          <div class="games-row" role="row"><strong role="cell">命运石之门</strong><span role="cell">已通关</span><span role="cell">17h+</span></div>
          <div class="games-row" role="row"><strong role="cell">山河旅探</strong><span role="cell">全成就</span><span role="cell">12h+</span></div>
        </div>

        <div class="games-gallery is-tall" aria-label="剧情向游戏截图">
          <figure class="game-shot">
            <a href="assets/game-narrative.jpg" data-shot><img src="assets/previews/game-narrative.webp" data-original-src="assets/game-narrative.jpg" alt="剧情向游戏时长记录" width="880" height="1339" loading="lazy" decoding="async" /></a>
            <figcaption>百日战纪、底特律、山河旅探、奇异人生、命运石之门、P5R 等</figcaption>
          </figure>
        </div>

        <div class="games-more">
          <span class="games-kicker">ALSO PLAYED / 其他玩过</span>
          <div class="tags">
            <span class="tag">底特律：变人（12h+）</span>
            <span class="tag">奇异人生（9h+）</span>
            <span class="tag">重返蓝鲸岛（全成就 · 9h+）</span>
            <span class="tag">妄想症：Deliver Me（9h+）</span>
            <span class="tag">弹丸论破 1/2/3</span>
            <span class="tag">人狼村之谜</span>
            <span class="tag">你去死吧！多数表决游戏</span>
            <span class="tag">小小梦魇 1/2/3</span>
            <span class="tag">Inside</span>
          </div>
        </div>

        <div class="games-reflection">
          <span class="games-kicker">PLAYER'S NOTE</span>
          <h4>关于剧情向</h4>
          <p>文字游戏对我来说更像在读一本会动的书，推进节奏自己控制，靠好奇心和想验证某个猜想往下走。我比较在意<strong>信息怎么给</strong>：线索是直接摊开，还是藏在对话和场景里让玩家自己拼；<strong>分支是不是真的会改变结局</strong>，而不是走个过场。推理类我会先把所有人的证词过一遍再下判断，多周目也愿意把没走的线补完。</p>
        </div>
      </section>

      <section class="games-section">
        <header class="games-heading">
          <div class="games-title-row">
            <span class="games-index">07</span>
            <div class="games-title-main">
              <h3>OTHER <span>&amp; 其他</span></h3>
              <p>经营、合作与开放世界</p>
            </div>
          </div>
          <div class="games-totals"><span class="games-badge games-badge-inline">时长与进度取自游戏内记录</span></div>
        </header>

        <div class="games-table" role="table" aria-label="其他游戏经历">
          <div class="games-row games-table-head" role="row"><span role="columnheader">游戏</span><span role="columnheader">进度 / 经历</span><span role="columnheader">游戏时长</span></div>
          <div class="games-row" role="row"><strong role="cell">我的世界</strong><span role="cell">长期在玩</span><span role="cell">3000h+</span></div>
          <div class="games-row" role="row"><strong role="cell">星露谷物语</strong><span role="cell">全成就</span><span role="cell">303h+</span></div>
          <div class="games-row" role="row"><strong role="cell">空洞骑士</strong><span role="cell">成就 46/63</span><span role="cell">294h+</span></div>
          <div class="games-row" role="row"><strong role="cell">空洞骑士：丝之歌</strong><span role="cell">成就 12/52</span><span role="cell">66h+</span></div>
          <div class="games-row" role="row"><strong role="cell">双人成行</strong><span role="cell">已通关</span><span role="cell">34h+</span></div>
          <div class="games-row" role="row"><strong role="cell">双影奇境</strong><span role="cell">已通关</span><span role="cell">14h+</span></div>
        </div>

        <div class="games-gallery is-tall" aria-label="其他游戏截图">
          <figure class="game-shot">
            <a href="assets/game-other.jpg" data-shot><img src="assets/previews/game-other.webp" data-original-src="assets/game-other.jpg" alt="幻兽帕鲁、双人成行、双影奇境、星露谷、空洞骑士时长记录" width="880" height="1029" loading="lazy" decoding="async" /></a>
            <figcaption>幻兽帕鲁、双人成行、双影奇境、星露谷物语、空洞骑士</figcaption>
          </figure>
        </div>

        <div class="games-more">
          <span class="games-kicker">ALSO PLAYED / 其他玩过</span>
          <div class="tags">
            <span class="tag">幻兽帕鲁（52h+）</span>
            <span class="tag">明日方舟：终末地（100h+）</span>
            <span class="tag">东方夜雀食堂（90h+）</span>
            <span class="tag">人类一败涂地（50h+）</span>
            <span class="tag">房产达人（15h+）</span>
            <span class="tag">Peak</span>
            <span class="tag">森林 1/2</span>
            <span class="tag">荒野大镖客 2</span>
            <span class="tag">博德之门 3</span>
            <span class="tag">霍格沃兹之遗</span>
            <span class="tag">女神异闻录 3 Reload</span>
          </div>
        </div>

        <div class="games-reflection">
          <span class="games-kicker">PLAYER'S NOTE</span>
          <h4>关于经营 / 合作</h4>
          <p>经营和合作类吸引我的是<strong>慢慢把东西做起来</strong>的过程：星露谷种田、我的世界搭建筑、双人成行两个人配合通关，节奏不快，但很容易一直玩下去。合作类更看配合，<strong>谁负责什么、什么时候等对方</strong>，比单打独斗有意思。</p>
        </div>
      </section>
    `,
  },
  quest: {
    en: "EXPERIENCE",
    title: "实习经历",
    html: `
      <section class="resume-sec">
        <header class="resume-sec-head"><h3>实习经历</h3><em>INTERNSHIP</em></header>

        <div class="resume-item">
          <div class="resume-date">
            <span class="resume-date-text">2026.09–2027.01</span>
            <img class="logo-netease logo-netease-light" src="assets/employer/netease.png" alt="网易游戏" />
            <img class="logo-netease logo-netease-dark" src="assets/employer/netease-dark.png" alt="网易游戏" />
          </div>
          <div>
            <h4>网易互娱 · 用户增长营销实习</h4>
            <div class="resume-stats tone-ember" role="group" aria-label="网易互娱实习成果">
              <span><b>200+</b>商品图</span>
              <span><b>100w+</b>直播观看</span>
              <span><b>4000w+</b>抖音曝光</span>
              <span><b>CPM 1.9</b>最低</span>
            </div>
            <ul class="resume-list">
              <li><b>两场直播预热：</b>写预热稿、整理素材、制作商品图和 KV，跟进提审，发布到官网、公众号和网易大神。产出 200+ 张商品图、20+ 套 KV，覆盖 3 个平台。</li>
              <li><b>5v5 赛事传播：</b>跟进线下预选赛、淘汰赛到总决赛，负责赛制落地、选手对接、赛程排期和现场预案，产出赛事规则图解和专题页预热。直播累计观看 100w+，增长 10%。</li>
              <li><b>达人对接与 KOC：</b>统筹 KOL 与 KOC 两条线，建联游戏直播博主、高粉 coser 20 位，抖音总曝光 4000w+；站外曝光最大化，CPM 最低做到 1.9。KOC 活动参与量 +30%、曝光 +50%。</li>
              <li><b>AI 素材库：</b>用 AI Agent 搭建营销短视频素材库，成片按角色和玩法切片打标、按投放场景出多版本文案，累计曝光 +60%、转化率 +30%。</li>
            </ul>
          </div>
        </div>

        <div class="resume-item">
          <div class="resume-date">
            <span class="resume-date-text">2026.06 — 2026.09</span>
            <img class="resume-logo" src="assets/employer/yingshang.png" alt="赢商网" />
          </div>
          <div>
            <h4>广东赢商网 · 数据运营实习</h4>
            <div class="resume-stats tone-blue" role="group" aria-label="赢商网实习成果">
              <span><b>6.8w</b>条数据</span>
              <span><b>95%</b>有效保留率</span>
              <span><b>7h→4.9h</b>单批时长</span>
              <span><b>0.8%</b>差错率</span>
            </div>
            <ul class="resume-list">
              <li><b>多源数据清洗：</b>处理商业选址咨询的地理、人口、消费三类原始数据，负责去重、缺失值分级、异常值校验、字段标准化和抽样复核，并把判定口径整理成 SOP 和四类模板，供同组复用。累计处理 6.8 万余条，有效保留率 95%。</li>
              <li><b>效率与复核：</b>把批量转换、去重、单位换算固化成脚本和 Excel 模板，按 12% 比例抽样复核，差错率超标的字段全量重检。单批次处理时长 7h → 4.9h，差错率控制在 0.8% 以内，新人上手周期缩短 30%。</li>
            </ul>
          </div>
        </div>
      </section>
    `,
  },

  works: {
    en: "WORKS",
    title: "作品",
    html: `
      <div class="works-overview">
        <div><span class="works-overview-kicker">SELECTED WORK / 作品目录</span><h3>让想法，<em>成为作品。</em></h3><p class="works-intro">从创意到执行，记录每一次具体的实践。</p></div>
        <div class="works-overview-path" aria-label="作品方向"><span>内容传播</span><span>达人合作</span><span>数据洞察</span><span data-track-only="game">独立开发</span></div>
      </div>

      <nav class="work-index" aria-label="作品分类">
        <a class="work-entry tone-blue" data-idx="01" role="button" tabindex="0" data-goto="officialContent">
          <div class="work-entry-copy">
            <span class="work-entry-label">01 <i>/</i> CONTENT</span>
            <span class="work-kicker">CASE 01 / OFFICIAL CHANNELS</span>
            <h3>官方内容与社媒运营</h3>
            <p data-track-only="game">资料片与赛事 · 两场直播 · 周年资料片 · 日常内容</p>
            <p data-track-only="marketing">内容更新与线下活动 · 两场直播 · 官方号日常</p>
            <div class="work-entry-stats">
              <span data-track-only="game"><b>100w+</b>赛事直播观看</span>
              <span data-track-only="game"><b>200+</b>端手游商品</span>
              <span data-track-only="marketing"><b>100w+</b>活动直播观看</span>
              <span data-track-only="marketing"><b>200+</b>商品图</span>
              <span><b>100w+</b>两场直播观看</span>
            </div>
            <span class="work-action">4 个项目 · 查看 <span aria-hidden="true">↗</span></span>
          </div>
          <div class="work-visual"><img class="work-entry-illus" src="assets/pet/card-official.webp?v=rose-garden187" alt="" loading="lazy" /></div>
        </a>
        <a class="work-entry tone-violet" data-idx="02" role="button" tabindex="0" data-goto="creatorWork">
          <div class="work-entry-copy">
            <span class="work-entry-label">02 <i>/</i> CREATORS</span>
            <span class="work-kicker">CASE 02 / KOL &amp; SOCIAL</span>
            <h3>达人合作与创作运营</h3>
            <p data-track-only="game">官方达人招募与审核 · 个人 cos 账号 · 拍摄构思与 BGM</p>
            <p data-track-only="marketing">达人招募与审核 · 个人内容账号 · 拍摄构思与选曲</p>
            <div class="work-entry-stats">
              <span><b>151</b>条稿件抽审</span>
              <span data-track-only="game"><b>10年</b>cos 爱好</span>
              <span data-track-only="marketing"><b>40+</b>条原创内容</span>
              <span><b>9年</b>B 站用户</span>
            </div>
            <span class="work-action">2 个部分 · 查看 <span aria-hidden="true">↗</span></span>
          </div>
          <div class="work-visual"><img class="work-entry-illus" src="assets/pet/card-kol.webp?v=rose-garden187" alt="" loading="lazy" /></div>
        </a>
        <a class="work-entry tone-ember" data-idx="03" role="button" tabindex="0" data-goto="dataWork">
          <div class="work-entry-copy">
            <span class="work-entry-label">03 <i>/</i> INSIGHTS</span>
            <span class="work-kicker">CASE 03 / DATA OPERATIONS</span>
            <h3>数据运营</h3>
            <p>礼包码对账 · 复核 SOP · AI Agent 审核 Skill</p>
            <div class="work-entry-stats">
              <span><b>12,687</b>行激活明细</span>
              <span><b>1,732</b>行标记待复核</span>
              <span><b>6.8w</b>条选址数据</span>
            </div>
            <span class="work-action">2 个案例 · 查看 <span aria-hidden="true">↗</span></span>
          </div>
          <div class="work-visual"><img class="work-entry-illus" src="assets/pet/card-data.webp?v=rose-garden187" alt="" loading="lazy" /></div>
        </a>
        <a class="work-entry tone-rose" data-idx="04" role="button" tabindex="0" data-goto="caseRoseGarden" data-track-only="game">
          <div class="work-entry-copy">
            <span class="work-entry-label">04 <i>/</i> PLAY</span>
            <span class="work-kicker">CASE 04 / INDEPENDENT BUILD</span>
            <h3>独立开发 · 3D 游戏 Demo</h3>
            <p>Godot 4 · 白模到可玩包 · AI 图生 3D 建模 · 三档画质</p>
            <div class="work-entry-stats">
              <span><b>1</b>个可玩包</span>
              <span><b>1100+</b>场景资源</span>
              <span><b>3</b>档画质</span>
            </div>
            <span class="work-action">查看案例 <span aria-hidden="true">↗</span></span>
          </div>
          <div class="work-visual"><img class="work-entry-illus" src="assets/pet/card-game.webp?v=rose-garden187" alt="" loading="lazy" /></div>
        </a>
      </nav>
    `,
  },
  officialContent: {
    caseNumber: "01",
    en: "OFFICIAL CHANNELS",
    title: "官方内容与社媒运营",
    html: `
      <a class="case-back" href="#works" data-goto="works">← 返回作品</a>
      <section class="work-map" aria-labelledby="work-map-title">
        <header class="work-map-head">
          <div>
            <span class="work-kicker">CONTENT MAP</span>
            <h3 id="work-map-title">官号项目坐标</h3>
          </div>
          <p>按内容形式和项目类型归类，不代表排名。</p>
        </header>
        <div class="work-map-plot">
          <div class="work-map-axes" aria-hidden="true">
            <span class="work-map-axis is-x"></span>
            <span class="work-map-axis is-y"></span>
            <span class="work-map-origin">O</span>
            <span class="work-map-label is-north">主线项目</span>
            <span class="work-map-label is-south">日常与配套</span>
            <span class="work-map-label is-west">图文与设计</span>
            <span class="work-map-label is-east">直播与互动</span>
          </div>
          <div class="project-grid work-map-grid">
            <a class="project-card tone-blue" href="#caseContent" data-goto="caseContent">
              <div class="project-card-heading has-preview">
                <div>
                  <span class="work-kicker"><span class="work-quadrant" aria-hidden="true">I</span>资料片与赛事</span>
                  <h4>万国霸业 · 资料片与赛事</h4>
                </div>
                <img class="project-preview" src="assets/previews/thumb.webp" data-original-src="assets/case/thumb.jpg" alt="" width="740" height="570" loading="eager" fetchpriority="high" decoding="async" />
              </div>
              <p>为《万国霸业》写图文框架、首曝长图和官网新闻；为潜龙争霸赛写赛程文案，跟进线下视觉物料。</p>
              <span class="work-action">查看案例 <span aria-hidden="true">↗</span></span>
            </a>

            <a class="project-card tone-ember" href="#caseDouble11" data-goto="caseDouble11">
              <div class="project-card-heading has-preview">
                <div>
                  <span class="work-kicker"><span class="work-quadrant" aria-hidden="true">II</span>直播宣推</span>
                  <h4>官方直播宣推 · 两场</h4>
                </div>
                <img class="project-preview" src="assets/previews/double11-kv.webp" data-original-src="assets/case/double11-kv.jpg" alt="" width="1000" height="563" loading="lazy" decoding="async" />
              </div>
              <p>独立撰写两场手游直播新闻稿，从选品清单、上架测试到线下现场跟进和播后复盘。</p>
              <span class="work-action">查看案例 <span aria-hidden="true">↗</span></span>
            </a>

            <a class="project-card" href="#officialDaily" data-goto="officialDaily">
              <div class="project-card-heading has-preview">
                <div>
                  <span class="work-kicker"><span class="work-quadrant" aria-hidden="true">III</span>日常内容</span>
                  <h4>日常官号内容</h4>
                </div>
                <img class="project-preview" src="assets/previews/thumb-daily.webp" data-original-src="assets/case/thumb-daily.jpg" alt="" width="1400" height="788" loading="lazy" decoding="async" />
              </div>
              <p>官网新闻、公众号撰稿与平面设计、抖音官号视频，按发布渠道整理。</p>
              <span class="work-action">查看内容分类 <span aria-hidden="true">↗</span></span>
            </a>

            <a class="project-card tone-violet" href="#caseAnniversary" data-goto="caseAnniversary">
              <div class="project-card-heading has-preview">
                <div>
                  <span class="work-kicker"><span class="work-quadrant" aria-hidden="true">IV</span>版本与互动</span>
                  <h4>十周年资料片「十载风华」</h4>
                </div>
                <img class="project-preview" src="assets/case/anni-thumb.jpg?v=rose-garden135" data-original-src="assets/case/anni-thumb.jpg" alt="十周年资料片「十载风华」主视觉" width="1200" height="675" loading="lazy" decoding="async" />
              </div>
              <p>资料片长图文、预约抽奖积木活动、双端官网换肤和召回短信，三平台九篇稿件配套落地。</p>
              <span class="work-action">查看案例 <span aria-hidden="true">↗</span></span>
            </a>
          </div>
        </div>
      </section>
    `,
  },
  officialDaily: {
    en: "DAILY CONTENT",
    title: "日常官号内容",
    html: `
      <a class="case-back" href="#officialContent" data-goto="officialContent">← 返回官方内容与社媒运营</a>

      <p class="case-detail-kicker">网易互娱《大唐无双》· 日常官号运营</p>
      <h3 class="case-detail-title">官网、公众号、抖音，每天都要出新东西</h3>
      <p class="case-detail-lead">日常内容跟项目稿不是一回事：官网新闻稿、抖音视频、公众号图文三块轮着来，一天要出好几条，写稿和做视频最费时间，也最容易重复。这两块我各固定了一套流程——模型先出草稿，方向我定，最后人工再过一遍。新闻稿从一篇 <strong>48 小时压到 12 小时</strong>，视频从 <strong>3 小时压到 1.5 小时</strong>。</p>

      <div class="case-stats">
        <span><b>48h → 12h</b>单篇新闻稿</span>
        <span><b>3h → 1.5h</b>单条视频</span>
        <span><b>1 天内</b>热点稿从选题到发布</span>
      </div>

      <section class="case-node focus-panel is-version" aria-labelledby="daily-video">
        <header class="case-node-head">
          <span class="focus-kicker">01 / 抖音官号视频</span>
          <div>
            <h4 id="daily-video">先出图，再让它动</h4>
            <p>官号视频日更，画面里的活动、时间、奖励不能错。先把关键帧定住，图没问题了再让它动，错一张就重画一张。</p>
            <p>赛事片和日常片不是一套做法，提示词我分开存着，换项目改几个词就能用。</p>
          </div>
        </header>
        <div class="case-stats">
          <span><b>95%</b>成片合格率</span>
          <span><b>1.5h</b>单条制作（原 3h）</span>
          <span><b>2</b>套风格模板</span>
        </div>

        <div class="kf-row">
          <figure class="kf-card">
            <a class="shot-frame" href="assets/case/keyframe-1.jpg" data-shot>
              <img src="assets/previews/keyframe-1.webp" data-original-src="assets/case/keyframe-1.jpg" alt="潜龙争霸赛收官首帧：五名角色站在舞台中央，画面写着喜茶小队登顶" width="1600" height="900" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>首帧 01 · 潜龙收官</b><span>先把夺冠画面定住，再拿这张图去生视频</span></figcaption>
          </figure>
          <figure class="kf-card">
            <a class="shot-frame" href="assets/case/keyframe-2.jpg" data-shot>
              <img src="assets/previews/keyframe-2.webp" data-original-src="assets/case/keyframe-2.jpg" alt="悬空战场首帧：锁链吊起的石台上多人交战，紫色雷电劈下" width="1600" height="900" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>首帧 02 · 悬空战场</b><span>同一个流程出的图，构图先定，动效后加</span></figcaption>
          </figure>
        </div>

        <div class="video-wall">
          <figure class="video-card">
            <video class="video-player" controls playsinline preload="none" poster="assets/previews/champ-road.webp" width="854" height="480">
              <source src="assets/video/champ-road.mp4" type="video/mp4" />
              你的浏览器不支持视频播放。
            </video>
            <figcaption>
              <span class="focus-step" aria-hidden="true">01</span>
              <b>冠军路程</b><span>手游潜龙争霸赛冠军队 · 0:31 · 先定关键帧，再图生视频</span>
            </figcaption>
          </figure>
          <figure class="video-card">
            <video class="video-player" controls playsinline preload="none" poster="assets/previews/qianlong-open.webp" width="854" height="480">
              <source src="assets/video/qianlong-open.mp4" type="video/mp4" />
              你的浏览器不支持视频播放。
            </video>
            <figcaption>
              <span class="focus-step" aria-hidden="true">02</span>
              <b>潜龙争霸赛 · 开赛</b><span>线下赛开场 · 0:38 · 只留赛事关键节点</span>
            </figcaption>
          </figure>
        </div>

        <div class="video-wall is-mixed">
          <figure class="video-card is-portrait">
            <video class="video-player" controls playsinline preload="none" poster="assets/previews/yaobaobao.webp" width="480" height="854">
              <source src="assets/video/yaobaobao.mp4" type="video/mp4" />
              你的浏览器不支持视频播放。
            </video>
            <figcaption>
              <span class="focus-step" aria-hidden="true">03</span>
              <b>要抱抱 · 百花蛊</b><span>竖版日常 · 0:15 · 跟热点，唯美向</span>
            </figcaption>
          </figure>
          <div class="video-side">
            <figure class="video-card">
              <video class="video-player" controls playsinline preload="none" poster="assets/previews/baihua.webp" width="854" height="480">
                <source src="assets/video/baihua.mp4" type="video/mp4" />
                你的浏览器不支持视频播放。
              </video>
              <figcaption>
                <span class="focus-step" aria-hidden="true">04</span>
                <b>百花医男</b><span>横版日常 · 0:08 · 情绪向，慢镜头</span>
              </figcaption>
            </figure>
            <p class="video-note">视频做了很多，这里只放 4 条代表性的：前两条聚焦赛事关键内容，后两条是跟热点做的日常唯美向。点开才加载，不占页面。</p>
            <div class="video-tags">
              <span>分镜脚本</span><span>定关键帧</span><span>图生视频</span><span>配音与字幕</span>
            </div>
          </div>
        </div>
      </section>

      <section class="case-node focus-panel is-version" aria-labelledby="daily-wechat">
        <header class="case-node-head">
          <span class="focus-kicker">02 / 图文与封面</span>
          <div>
            <h4 id="daily-wechat">公众号与封面</h4>
          </div>
        </header>
        <div class="case-media is-pair">
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <div class="shot-frame" tabindex="0" role="region" aria-label="十周年资料片公众号图文排版，可上下滚动">
                <img src="assets/case/gzh-anniv.jpg" alt="《大唐无双》手游十周年资料片公众号图文排版：上线时间、免费外观、新场景与跨服团战" width="640" height="5872" loading="lazy" decoding="async" />
              </div>
              <span class="shot-hint">在框内向下滚动 ↕</span>
            </div>
            <figcaption>
              <b>公众号排版 · 十周年资料片推文</b><span>整篇 5,900 px · 截图为其中一段</span>
              <a class="shot-open" href="assets/case/gzh-anniv.jpg" target="_blank" rel="noopener">查看整篇 ↗</a>
            </figcaption>
          </figure>
          <div class="cover-stack">
            <figure class="case-cover">
              <a class="cover-frame" href="assets/case/cover-classic.jpg" data-shot>
                <img src="assets/previews/cover-classic.webp?v=gzh4" data-original-src="assets/case/cover-classic.jpg" alt="手游经典服更新公告封面：水墨岩壁前的白发角色与金字更新公告" width="500" height="212" loading="lazy" decoding="async" />
              </a>
              <figcaption>手游 · 经典服公告</figcaption>
            </figure>
            <figure class="case-cover">
              <a class="cover-frame" href="assets/case/cover-gold.jpg" data-shot>
                <img src="assets/previews/cover-gold.webp?v=gzh4" data-original-src="assets/case/cover-gold.jpg" alt="手游黄金战服更新公告封面：深空紫蓝背景下的青发角色" width="500" height="212" loading="lazy" decoding="async" />
              </a>
              <figcaption>手游 · 黄金战服公告</figcaption>
            </figure>
            <figure class="case-cover">
              <a class="cover-frame" href="assets/case/cover-mobile.jpg" data-shot>
                <img src="assets/previews/cover-mobile.webp?v=gzh4" data-original-src="assets/case/cover-mobile.jpg" alt="手游节日版本更新公告封面：万圣节夜色与南瓜灯" width="500" height="212" loading="lazy" decoding="async" />
              </a>
              <figcaption>手游 · 节日版本公告</figcaption>
            </figure>
          </div>
        </div>
        <div class="case-stats">
          <span><b>12 月 17 日</b>资料片上线</span>
          <span><b>30+ 件</b>往期外观自选</span>
          <span><b>20v20</b>跨服团战</span>
          <span><b>3.3 折</b>新外观首购</span>
        </div>
      </section>

      <section class="case-node focus-panel is-version" aria-labelledby="daily-news">
        <header class="case-node-head">
          <span class="focus-kicker">03 / 官网新闻</span>
          <div>
            <h4 id="daily-news">新闻稿：先出骨架，再往里填</h4>
            <p>官网的版本公告、活动预告、直播回顾都是我写。现在先让模型按固定结构出一版，我再对着活动规则逐条改，单篇从 <strong>48 小时压到 12 小时</strong>。</p>
            <p>端游和手游两个站点各发一版，标题和首段分开写。下面六篇是最近的例子，点左边日期换。</p>
          </div>
        </header>
        <div class="news-switch">
          <div class="news-list" role="tablist" aria-label="新闻稿切换">
            <button class="news-item is-active" type="button" role="tab" aria-selected="true" data-news="0" data-title="11.27 抖音官号直播 重点回顾" data-href="https://dt.163.com/news/official/2026/11/30/21520_1321538.html">
              <span class="news-date">11.30</span>
              <b>直播重点回顾</b>
              <span class="news-desc">直播讲完，隔天整理成稿</span>
            </button>
            <button class="news-item" type="button" role="tab" aria-selected="false" data-news="1" data-title="岁末资料片「万国霸业」更新首曝" data-href="https://dtws.163.com/news/2026/11/02/11739_1318412.html">
              <span class="news-date">11.02</span>
              <b>资料片更新首曝</b>
              <span class="news-desc">版本改了什么，一次说清</span>
            </button>
            <button class="news-item" type="button" role="tab" aria-selected="false" data-news="2" data-title="「万国霸业」年末资料片玩法全解析" data-href="https://dtws.163.com/news/2026/11/06/11739_1318987.html">
              <span class="news-date">11.06</span>
              <b>玩法全解析</b>
              <span class="news-desc">首曝之后，把玩法拆开</span>
            </button>
            <button class="news-item" type="button" role="tab" aria-selected="false" data-news="3" data-title="12.08 双十二直播特惠预热稿" data-href="https://dt.163.com/news/official/2026/12/08/21520_1322281.html">
              <span class="news-date">12.08</span>
              <b>双十二直播特惠稿</b>
              <span class="news-desc">手游直播商品与折扣口径</span>
            </button>
            <button class="news-item" type="button" role="tab" aria-selected="false" data-news="4" data-title="12.10 十周年资料片「十载风华」预告" data-href="https://dt.163.com/news/official/2026/12/10/21520_1322650.html">
              <span class="news-date">12.10</span>
              <b>十周年资料片预告</b>
              <span class="news-desc">手游周年版本与福利梳理</span>
            </button>
            <button class="news-item" type="button" role="tab" aria-selected="false" data-news="5" data-title="12.11 端游十六周年庆特服「神兵风云」" data-href="https://dtws.163.com/news/2026/12/11/11739_1322722.html">
              <span class="news-date">12.11</span>
              <b>周年庆特服招募</b>
              <span class="news-desc">端游特服玩法与报名通道</span>
            </button>
          </div>
          <figure class="news-stage">
            <div class="news-bar">
              <b class="news-title">11.27 抖音官号直播 重点回顾</b>
              <a class="news-open" href="https://dt.163.com/news/official/2026/11/30/21520_1321538.html" target="_blank" rel="noopener">新窗口打开 ↗</a>
            </div>
            <div class="news-frame">
              <div class="news-slide is-active" data-news="0">
                <img src="assets/case/news-1.jpg" width="1000" height="1272" alt="《大唐无双》手游新闻页：11.27 抖音官号直播重点回顾" decoding="async" />
              </div>
              <div class="news-slide" data-news="1">
                <img src="assets/case/news-2.jpg" width="1000" height="2902" alt="《大唐无双》端游新闻页：岁末资料片「万国霸业」更新首曝" decoding="async" />
              </div>
              <div class="news-slide" data-news="2">
                <img src="assets/case/news-3.jpg" width="1000" height="2967" alt="《大唐无双》端游新闻页：「万国霸业」年末资料片玩法全解析" decoding="async" />
              </div>
              <div class="news-slide" data-news="3">
                <img src="assets/case/news-4.jpg" width="1000" height="4566" alt="《大唐无双》手游新闻页：双十二直播特惠预热稿" decoding="async" />
              </div>
              <div class="news-slide" data-news="4">
                <img src="assets/case/news-5.jpg" width="1000" height="4095" alt="《大唐无双》手游新闻页：十周年资料片「十载风华」预告" decoding="async" />
              </div>
              <div class="news-slide" data-news="5">
                <img src="assets/case/news-6.jpg" width="1000" height="3299" alt="《大唐无双》端游新闻页：十六周年庆特服「神兵风云」" decoding="async" />
              </div>
            </div>
            <figcaption class="news-foot">点击左侧切换 · 框内滚动阅读</figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node focus-panel is-version" aria-labelledby="daily-visual">
        <header class="case-node-head">
          <span class="focus-kicker">04 / 视觉物料</span>
          <div>
            <h4 id="daily-visual">视觉物料</h4>
          </div>
        </header>
        <div class="vision-grid">
            <figure class="vision-item">
              <a class="vision-frame" href="assets/case/vision-1.jpg" data-shot>
                <img src="assets/previews/vision-1.webp" data-original-src="assets/case/vision-1.jpg" width="1600" height="900" alt="十周年主视觉：「十载无双踏歌行」资料片头图" loading="lazy" decoding="async" />
              </a>
              <figcaption>十周年主视觉：「十载无双踏歌行」资料片头图</figcaption>
            </figure>
            <figure class="vision-item">
              <a class="vision-frame" href="assets/case/vision-2.jpg" data-shot>
                <img src="assets/previews/vision-2.webp" data-original-src="assets/case/vision-2.jpg" width="1600" height="900" alt="双十一主视觉：直播福利节 · 双十一限定" loading="lazy" decoding="async" />
              </a>
              <figcaption>双十一主视觉：直播福利节 · 双十一限定</figcaption>
            </figure>
            <figure class="vision-item">
              <a class="vision-frame" href="assets/case/vision-3.jpg" data-shot>
                <img src="assets/previews/vision-3.webp" data-original-src="assets/case/vision-3.jpg" width="1357" height="764" alt="专服 H5 主视觉：新区预约页头图" loading="lazy" decoding="async" />
              </a>
              <figcaption>专服 H5 主视觉：新区预约页头图</figcaption>
            </figure>
            <figure class="vision-item">
              <a class="vision-frame" href="assets/case/vision-4.jpg" data-shot>
                <img src="assets/previews/vision-4.webp" data-original-src="assets/case/vision-4.jpg" width="1600" height="900" alt="资料片 KV：「万国霸业」11.13 上线" loading="lazy" decoding="async" />
              </a>
              <figcaption>资料片 KV：「万国霸业」11.13 上线</figcaption>
            </figure>
            <figure class="vision-item">
              <a class="vision-frame" href="assets/case/vision-5.jpg" data-shot>
                <img src="assets/previews/vision-5.webp?v=season-scroll" data-original-src="assets/case/vision-5.jpg" width="1600" height="900" alt="资料片 KV：「十六载 · 四季长卷」" loading="lazy" decoding="async" />
              </a>
              <figcaption>资料片 KV：「十六载 · 四季长卷」</figcaption>
            </figure>
            <figure class="vision-item">
              <a class="vision-frame" href="assets/case/vision-6.jpg" data-shot>
                <img src="assets/previews/vision-6.webp" data-original-src="assets/case/vision-6.jpg" width="1920" height="1080" alt="争霸赛开赛宣传：武侠五角色群像" loading="lazy" decoding="async" />
              </a>
              <figcaption>争霸赛开赛宣传</figcaption>
            </figure>
        </div>
      </section>

      <section class="case-node focus-panel is-live" aria-labelledby="daily-data">
        <header class="case-node-head">
          <span class="focus-kicker">05 / 半年数据</span>
          <div>
            <h4 id="daily-data">运营期间，官号粉丝涨了 <strong>12%</strong></h4>
            <p>把运营期间的数据放在一起看：端手游两个官号合计播放与曝光 <strong>17w+</strong>，粉丝从 <strong>4.75 万</strong> 涨到 <strong>5.33 万</strong>，净增 <strong>5,800+</strong>，整体增幅 <strong>+12%</strong>。分渠道看，端游涨得更快，同期 <strong>+24%</strong>；手游是 <strong>+4.1%</strong>。</p>
            <p>其中 AI 素材产出 <strong>39 条</strong>，累计播放 <strong>15w+</strong>，单条平均 <strong>3,800+</strong>，互动率 <strong>0.82%</strong>，端游渠道贡献了 <strong>96%</strong> 的播放。</p>
          </div>
        </header>
        <div class="case-stats">
          <span><b>+12%</b>官号粉丝整体增幅</span>
          <span><b>17w+</b>运营期间播放与曝光</span>
          <span><b>5,800+</b>粉丝净增</span>
          <span><b>39 条</b>AI 素材 · <b>15w+</b>播放</span>
        </div>
      </section>

      <a class="case-back" href="#officialContent" data-goto="officialContent">← 返回官方内容与社媒运营</a>
    `,
  },
  creatorWork: {
    caseNumber: "02",
    en: "KOL & SOCIAL",
    title: "达人合作与创作运营",
    html: `
      <a class="case-back" href="#works" data-goto="works">← 返回作品</a>
      <p class="works-intro">在《大唐无双》做达人招募和内容审核，也独立运营抖音 cos 账号。</p>
      <div class="duo">
        <span class="duo-tag is-a" aria-hidden="true">对外 · 达人合作</span>
        <span class="duo-tag is-b" aria-hidden="true">对内 · 十年爱好</span>
        <div class="project-grid is-duo is-split">
        <a class="project-card tone-blue" href="#caseKocKol" data-goto="caseKocKol">
          <div class="project-card-heading has-preview">
            <div>
              <span class="work-kicker">大唐无双 · 黄金战斗服新区</span>
              <h3>KOC / KOL 合作</h3>
            </div>
            <img class="project-preview" src="assets/case/koc-coop.jpg" alt="" width="1000" height="357" loading="lazy" decoding="async" />
          </div>
          <p>统筹 KOL 与 KOC 两条线：建联、brief、三审、评论区发码回收，最后按平台算 CPM，把站外曝光拉到最大。</p>
          <div class="case-stats">
            <span><b>20 位</b>建联</span>
            <span><b>4000w+</b>抖音曝光</span>
            <span><b>CPM 1.9</b>最低</span>
          </div>
          <span class="work-action">查看案例 <span aria-hidden="true">↗</span></span>
        </a>
        <a class="project-card tone-violet" href="#caseStarPlan" data-goto="caseStarPlan">
          <div class="project-card-heading has-preview">
            <div>
              <span class="work-kicker">大唐无双 · 抖音创作者合作</span>
              <h3>从达人招募到投稿审核</h3>
            </div>
            <img class="project-preview" src="assets/previews/koc-kv.webp" data-original-src="assets/case/koc-kv.jpg" alt="" width="750" height="500" loading="lazy" decoding="async" />
          </div>
          <p>参与周年庆新区的达人招募，写招募文案并跟进设计成稿；往期也做过创作者投稿抽审。</p>
          <div class="case-stats">
            <span><b>1</b>套招募文案与长图</span>
            <span><b>151</b>条往期稿件抽审</span>
          </div>
          <span class="work-action">查看案例 <span aria-hidden="true">↗</span></span>
        </a>
        <a class="project-card tone-ember" href="#casePersonalAccount" data-goto="casePersonalAccount">
          <div class="project-card-heading has-preview">
            <div>
              <span class="work-kicker">个人 · 抖音</span>
              <h3>cos 账号运营</h3>
            </div>
            <img class="project-preview" src="assets/previews/personal-asuka-hero.webp?v=rose-garden187" data-original-src="assets/case/personal-asuka-hero.jpg?v=rose-garden187" alt="" width="800" height="450" loading="lazy" decoding="async" />
          </div>
          <p>Cos 是我坚持了十年的爱好。这里放一些账号记录、拍照前的构思，还有我喜欢的角色和画面。</p>
          <div class="case-stats">
            <span data-track-only="game"><b>10年</b>cos 爱好</span>
              <span data-track-only="marketing"><b>40+</b>条原创内容</span>
            <span><b>9年</b>B 站用户</span>
            <span><b>1</b>份拍摄构思</span>
          </div>
          <span class="work-action">查看案例 <span aria-hidden="true">↗</span></span>
        </a>
        </div>
      </div>
    `,
  },
  dataWork: {
    caseNumber: "03",
    en: "DATA OPERATIONS",
    title: "数据运营",
    html: `
      <a class="case-back" href="#works" data-goto="works">← 返回作品</a>
      <p class="works-intro">整理能用来对账的数据，也把判断标准和复核步骤留下来，给下一批数据接着用。</p>
      <div class="ledger">
        <div class="ledger-head" aria-hidden="true">
          <span>NO.</span><span>做了什么</span><span>规模</span>
        </div>
        <a class="ledger-row tone-blue" href="#caseCodeData" data-goto="caseCodeData">
          <span class="ledger-no">01</span>
          <div class="ledger-body">
            <span class="work-kicker">网易互娱 · 礼包码核销</span>
            <h3>礼包码对账与结算审核</h3>
            <p>整理五批礼包码的激活记录，交付对账表和复核 SOP；还做了一个 AI Agent Skill，按当期规则复算达人结算。</p>
            <span class="work-action">查看案例 <span aria-hidden="true">↗</span></span>
          </div>
          <dl class="ledger-figures">
            <div><dt>激活记录</dt><dd>12,687 行</dd></div>
            <div><dt>标记待复核</dt><dd>1,732 行</dd></div>
            <div><dt>AI 审核 Skill</dt><dd>1 个</dd></div>
          </dl>
        </a>
        <a class="ledger-row tone-ember" href="#caseDataClean" data-goto="caseDataClean">
          <span class="ledger-no">02</span>
          <div class="ledger-body">
            <span class="work-kicker">赢商网 · 商业选址数据</span>
            <h3>爬虫匹配核查与数据清洗</h3>
            <p>逐条核查抓取数据与内部库是否对得上，按比例抽检再人工复核；去重、缺失值分级、异常值处置的口径写成 SOP。</p>
            <span class="work-action">查看案例 <span aria-hidden="true">↗</span></span>
          </div>
          <dl class="ledger-figures">
            <div><dt>原始数据</dt><dd>6.8w+ 条</dd></div>
            <div><dt>有效保留率</dt><dd>95%</dd></div>
            <div><dt>单批处理时长</dt><dd>7h → 4.9h</dd></div>
          </dl>
        </a>
      </div>
    `,
  },
  caseContent: {
    en: "VERSION & EVENT",
    title: "万国霸业 · 资料片与赛事",
    html: `
      <div class="case-layout">
        <div class="case-main">
      <a class="case-back" href="#officialContent" data-goto="officialContent">← 返回官方内容与社媒运营</a>


      <header class="case-banner">
        <img class="case-banner-image" src="assets/previews/hero.webp?v=rose-garden187" data-original-src="assets/case/hero.jpg?v=rose-garden187" alt="" width="1000" height="542" decoding="async" />
        <div class="case-banner-copy">
          <p class="case-detail-kicker">网易互娱《大唐无双》· 2026 年末</p>
          <h3 class="case-detail-title">资料片宣发与<span>赛事内容</span></h3>
          <p class="case-detail-lead">《万国霸业》资料片和潜龙争霸赛同期推进。我跟进两条内容线：资料片讲玩法更新、新区和开服福利；赛事讲怎么报名、每一轮怎么打，以及总决赛现场的信息。</p>
        </div>
      </header>

      <section class="case-meta" aria-label="资料片与赛事关键日期">
        <div><span><time datetime="2026-10-20">10.20</time></span><b>潜龙争霸赛开赛</b></div>
        <div><span><time datetime="2026-11-02">11.02</time></span><b>资料片首曝</b></div>
        <div><span><time datetime="2026-11-13">11.13</time></span><b>资料片及新区上线</b></div>
        <div><span><time datetime="2026-11-22">11.22</time></span><b>赛事线下总决赛</b></div>
      </section>

      <h4 class="case-subhead">我的分工</h4>
      <ul class="resume-list">
        <li><b>前期对接：</b>和产品、赛事团队确认玩法改动、上线时间、赛制和赛程。</li>
        <li><b>资料片宣发：</b>拆图文框架，写首曝长图、官网新闻稿和新服招募文案，跟进发布。</li>
        <li><b>潜龙争霸赛：</b>按轮次写赛程视频文案，跟进活动封面、场馆主视觉、对阵大屏和冠军 KV。</li>
      </ul>

      <h4 class="case-subhead">项目时间线</h4>

      <div class="case-milestones">
        <section class="case-milestone">
          <header class="case-milestone-head">
            <time class="case-node-date" datetime="2026-10-20">10.20</time>
            <h4>潜龙争霸赛开赛</h4>
          </header>
          <p class="case-detail-text">开赛文案先交代 5V5 的组队和报名方式，再列出预热赛、淘汰赛、双败赛和总决赛的日期。</p>
          <a class="case-doc" href="assets/case/video-5v5.png" data-shot>
            <img src="assets/previews/video-5v5.webp" data-original-src="assets/case/video-5v5.png" alt="潜龙争霸赛 5V5 赛程视频文案" width="250" height="187" loading="lazy" decoding="async" />
            <span><b>5V5 赛程视频 · 文案</b><em>报名方式与关键赛程</em></span>
          </a>
        </section>

        <section class="case-milestone">
          <header class="case-milestone-head">
            <time class="case-node-date" datetime="2026-10-31">10.31</time>
            <h4>淘汰赛</h4>
          </header>
          <p class="case-detail-text">淘汰赛图解逐轮标出 64 强到 8 强的种子队避让规则，也提醒玩家：种子队仍要赢下每轮才能晋级。</p>
          <a class="case-doc" href="assets/case/event-seed-protection.jpg" data-shot>
            <img src="assets/previews/event-seed-protection.webp" data-original-src="assets/case/event-seed-protection.jpg" alt="潜龙争霸赛淘汰赛种子保护图解：从 64 强到 8 强的对阵规则" width="186" height="330" loading="lazy" decoding="async" />
            <span><b>种子保护图解</b><em>种子队怎么定、每轮怎么排对阵</em></span>
          </a>
        </section>
      </div>

      <section class="case-node focus-panel is-version" aria-labelledby="version-focus-title">
        <header class="case-node-head">
          <span class="focus-kicker"><time datetime="2026-11-02">11.02</time> / 版本首曝</span>
          <div>
            <h4 id="version-focus-title">从图文框架到首曝长图</h4>
            <p>首曝先回答玩家「这次改了什么」。<strong>我在图文框架里分开经典服、黄金服和赛事安排，再把各自的重点写进首曝长图。</strong>玩家可以按服查更新，也能直接找到赛事信息。</p>
          </div>
        </header>
        <div class="case-media is-pair">
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <div class="shot-frame" tabindex="0" role="region" aria-label="图文框架，可上下滚动">
                <img src="assets/previews/framework.webp" data-original-src="assets/case/framework.jpg" alt="大唐无双万国霸业图文框架文档" width="780" height="5460" loading="lazy" decoding="async" />
              </div>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <span class="focus-step" aria-hidden="true">01</span>
              <b>图文框架</b>
              <span>按经典服、黄金服、赛事拆分要讲的信息</span>
              <a class="shot-open" href="assets/case/framework.jpg" target="_blank" rel="noopener">原图 ↗</a>
            </figcaption>
          </figure>
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <div class="shot-frame" tabindex="0" role="region" aria-label="版本内容长图，可上下滚动">
                <img src="assets/previews/keyvisual.webp" data-original-src="assets/case/keyvisual.jpg" alt="大唐无双万国霸业资料片更新内容长图" width="780" height="4534" loading="lazy" decoding="async" />
              </div>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <span class="focus-step" aria-hidden="true">02</span>
              <b>成品 · 版本内容长图</b>
              <span>玩家可以按服查国战、赛季玩法等改动，再单独看赛事安排</span>
              <a class="shot-open" href="assets/case/keyvisual.jpg" target="_blank" rel="noopener">原图 ↗</a>
            </figcaption>
          </figure>
        </div>
        <div class="case-docs">
          <a class="case-doc" href="assets/case/news-1102.png" data-shot>
            <img src="assets/previews/news-1102.webp" data-original-src="assets/case/news-1102.png" alt="万国霸业更新首曝新闻稿" width="250" height="271" loading="lazy" decoding="async" style="width: 64px; height: 82px; flex: none;" />
            <span><b>官网首曝新闻稿</b><em>国战与赛季玩法改动</em></span>
          </a>
        </div>
      </section>

      <div class="case-milestones">
        <section class="case-milestone">
          <header class="case-milestone-head">
            <time class="case-node-date" datetime="2026-11-07">11.07</time>
            <h4>双败赛</h4>
          </header>
          <p class="case-detail-text">四强阶段的赛程视频文案讲清三件事：五局三胜、两败出局，最后两支队伍进入线下总决赛。</p>
          <a class="case-doc" href="assets/case/video-dual.png" data-shot>
            <img src="assets/previews/video-dual.webp" data-original-src="assets/case/video-dual.png" alt="双败赛开战视频文案" width="250" height="172" loading="lazy" decoding="async" />
            <span><b>双败赛开战视频 · 文案</b><em>四强对抗与晋级规则</em></span>
          </a>
        </section>

        <section class="case-milestone">
          <header class="case-milestone-head">
            <time class="case-node-date" datetime="2026-11-12">11.12</time>
            <h4>官网开战预告</h4>
          </header>
          <p class="case-detail-text">官网稿先交代资料片和黄金战服新区「森罗万象」在 11.13 开启，再说明新玩法和开服福利。</p>
          <a class="case-doc" href="assets/case/news-1112.png" data-shot>
            <img src="assets/previews/news-1112.webp" data-original-src="assets/case/news-1112.png" alt="万国霸业开战预告新闻稿" width="250" height="264" loading="lazy" decoding="async" />
            <span><b>官网开战稿</b><em>上线时间、新区与福利</em></span>
          </a>
        </section>
      </div>

      <section class="case-node">
        <header class="case-node-head">
          <time class="case-node-date" datetime="2026-11-13">11.13</time>
          <div>
            <h4>资料片上线 · 新玩法图解</h4>
            <p>资料片与新区「森罗万象」上线时，社媒图解接着讲「具体怎么玩」：新赛季用一张图做总览，国战报名、冰原战场计分和武经套装各用一张。</p>
            <p><b>拿冰原战场来说：</b>上半张用「15V15」和「四塔争夺、中央夺旗」交代这局打什么，底下再讲怎么得分、怎么赢：占塔持续得分，夺旗回塔加分；20 分钟决胜，先达 3000 分获胜。点图可放大。</p>
          </div>
        </header>
        <div class="case-media is-narrow" style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));">
          <div class="case-media is-pair" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
            <figure class="case-shot">
              <a class="shot-frame play-preview" href="assets/case/play-season.jpg" data-shot>
                <img src="assets/previews/play-season.webp" data-original-src="assets/case/play-season.jpg" alt="新赛季三大重点：任务链、战阶、赛事" width="560" height="995" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>新赛季总览</b><span>任务链、战阶奖励、1V1 / 5V5 每周轮换</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame play-preview" href="assets/case/play-nation-war.jpg" data-shot>
                <img src="assets/previews/play-nation-war.webp" data-original-src="assets/case/play-nation-war.jpg" alt="万国霸业国战玩法与报名安排" width="560" height="995" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>万国霸业 · 国战</b><span>一国三帮，每周报名、周五开战</span></figcaption>
            </figure>
          </div>
          <div class="case-media is-pair" style="grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 0;">
            <figure class="case-shot">
              <a class="shot-frame play-preview" href="assets/case/play-icefield.jpg" data-shot>
                <img src="assets/previews/play-icefield.webp" data-original-src="assets/case/play-icefield.jpg" alt="冰原战场四塔争夺、中央夺旗和获胜条件" width="560" height="995" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>冰原战场</b><span>15V15：占塔持续得分，夺旗回塔加分</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame play-preview" href="assets/case/play-wujing.jpg" data-shot>
                <img src="assets/previews/play-wujing.webp" data-original-src="assets/case/play-wujing.jpg" alt="武经赛季套装：一经统御，六略成套" width="560" height="995" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>武经套装</b><span>1 经统御、6 略成套</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="case-node" aria-labelledby="finale-title">
        <div class="case-split">
        <div class="case-split-copy">
          <header class="case-node-head">
            <time class="case-node-date" datetime="2026-11-22">11.22</time>
            <div>
              <h4 id="finale-title">线下总决赛与达人场</h4>
              <p>5V5 总决赛在广州网易园区举行，我跟进场馆主视觉、对阵大屏和赛后 KV。达人线下赛用同一个场馆，节奏更碎：名单、行程、到位、发稿、结算都压在两三天里跑完。</p>
            </div>
          </header>
          <div style="--photo-height: clamp(140px, 22vw, 190px); margin-bottom: 18px;">
            <div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; margin-bottom: 8px;">
              <h5 id="finale-photos-title" class="case-tag">总决赛现场 · 3 张</h5>
              <span class="case-detail-text" style="font-size: 11.5px;">← 左右滑动 → · 点图放大</span>
            </div>
            <div role="region" aria-labelledby="finale-photos-title" tabindex="0" style="display: flex; gap: 10px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; padding-bottom: 6px; scrollbar-width: thin; scrollbar-color: var(--line-strong) transparent;">
              <figure class="case-shot" style="flex: 0 0 78%; max-width: 420px; scroll-snap-align: start;">
                <a class="shot-frame" href="assets/case/finale-stage.jpg" data-shot>
                  <img src="assets/previews/finale-stage.webp" data-original-src="assets/case/finale-stage.jpg" alt="潜龙争霸赛总决赛舞台全景与大屏主视觉" width="1000" height="563" loading="lazy" decoding="async" style="height: var(--photo-height); object-fit: contain; background: #0b1117;" />
                </a>
                <figcaption><b>01 / 03</b><span>舞台全景</span></figcaption>
              </figure>
              <figure class="case-shot" style="flex: 0 0 78%; max-width: 420px; scroll-snap-align: start;">
                <a class="shot-frame" href="assets/case/finale-trophy.jpg" data-shot>
                  <img src="assets/previews/finale-trophy.webp" data-original-src="assets/case/finale-trophy.jpg" alt="潜龙争霸赛现场奖杯特写" width="1000" height="1333" loading="lazy" decoding="async" style="height: var(--photo-height); object-fit: contain; background: #0b1117;" />
                </a>
                <figcaption><b>02 / 03</b><span>奖杯特写</span></figcaption>
              </figure>
              <figure class="case-shot" style="flex: 0 0 78%; max-width: 420px; scroll-snap-align: start;">
                <a class="shot-frame" href="assets/case/finale-champion.jpg" data-shot>
                  <img src="assets/previews/finale-champion.webp" data-original-src="assets/case/finale-champion.jpg" alt="总决赛冠军揭晓时的大屏和舞台烟雾效果" width="1000" height="750" loading="lazy" decoding="async" style="height: var(--photo-height); object-fit: contain; background: #0b1117;" />
                </a>
                <figcaption><b>03 / 03</b><span>冠军揭晓</span></figcaption>
              </figure>
            </div>
          </div>
        </div>
        <ol class="case-flow" aria-label="达人线下赛链路">
          <li>
            <span class="flow-no" aria-hidden="true">01</span>
            <b>定名单</b>
            <p>从达人库和历史合作里挑，按粉丝量、内容风格、过往配合度分档。</p>
          </li>
          <li>
            <span class="flow-no" aria-hidden="true">02</span>
            <b>发邀约</b>
            <p>确认档期、行程和到场人数，把证件与联系方式一次收齐。</p>
          </li>
          <li>
            <span class="flow-no" aria-hidden="true">03</span>
            <b>到场对接</b>
            <p>签到、发物料、定拍摄点位，提前说清当天要发什么。</p>
          </li>
          <li>
            <span class="flow-no" aria-hidden="true">04</span>
            <b>现场产出</b>
            <p>素材当天切条，达人按约定的条数和时间点发布。</p>
          </li>
          <li>
            <span class="flow-no" aria-hidden="true">05</span>
            <b>回收复盘</b>
            <p>内容归档、数据汇总、按条结算，合适的留进下次名单。</p>
          </li>
        </ol>
        </div>
        <figure class="case-shot is-scroll">
            <div class="shot-box">
              <div class="shot-frame" tabindex="0" role="region" aria-label="线下场馆与主视觉，可上下滚动" style="max-height: clamp(240px, 30vw, 330px);">
                <img src="assets/previews/offline.webp" data-original-src="assets/case/offline.jpg" alt="潜龙争霸赛线下总决赛场馆与主视觉" width="1000" height="1687" loading="lazy" decoding="async" />
              </div>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <b>线下总决赛物料</b>
              <span>场馆主视觉、对阵大屏、冠军与胜利 KV</span>
              <a class="shot-open" href="assets/case/offline.jpg" target="_blank" rel="noopener">原图 ↗</a>
            </figcaption>
        </figure>
      </section>

      <h4 class="case-subhead">新服配套物料</h4>
      <div class="case-docs">
        <a class="case-doc" href="assets/case/cover-commander.png" data-shot>
          <img src="assets/previews/cover-commander.webp" data-original-src="assets/case/cover-commander.png" alt="最强指挥招募封面与文案" width="250" height="248" loading="lazy" decoding="async" style="width: 64px; height: 82px; flex: none;" />
          <span><b>「最强指挥」招募</b><em>黄金战服 11 月新服 · 标题、文案与封面</em></span>
        </a>
      </div>

      <h4 class="case-subhead">赛事产出与结果</h4>
      <div class="case-stats">
        <span><b>3</b>支赛程视频</span>
        <span><b>1</b>套线下主视觉</span>
        <span><b>100w+</b>赛事直播累计观看</span>
      </div>

      <h4 class="case-subhead">复盘</h4>
      <p class="case-detail-text">两条内容线的顺序不一样：资料片首曝先讲改动，上线前把时间和福利说明白，上线阶段再讲具体玩法；赛事开赛先讲报名，开打后按轮次更新规则和对阵。写每份物料之前，先看玩家在这个节点最需要哪条信息。</p>

      <a class="case-back" href="#officialContent" data-goto="officialContent">← 返回官方内容与社媒运营</a>
    
        </div>
        <aside class="case-side">
      <section class="proj-info tone-blue">
        <h4>项目信息</h4>
        <dl>
          <div><dt>项目类型</dt><dd>资料片宣发 / 赛事内容</dd></div>
          <div><dt>我的角色</dt><dd>文案与图文框架</dd></div>
          <div><dt>时间</dt><dd>2026.10 — 11</dd></div>
          <div><dt>平台</dt><dd>官网 / 公众号 / 抖音</dd></div>
          <div><dt>关键节点</dt><dd>首曝长图 · 赛程文案 · 线下物料</dd></div>
        </dl>
        <p class="proj-core"><span>核心能力</span>图文框架搭建、赛程文案、跨平台分发。</p>
      </section>
        </aside>
      </div>
    `,
  },
  caseDouble11: {
    en: "LIVESTREAM PROMOTION",
    title: "官方直播宣推",
    html: `
      <div class="case-layout">
        <div class="case-main">
      <a class="case-back" href="#officialContent" data-goto="officialContent">← 返回官方内容与社媒运营</a>


      <p class="case-detail-kicker">网易互娱《大唐无双》· 双十一 / 双十二</p>
      <h3 class="case-detail-title">两场直播，同一套从线上到线下的流程</h3>
      <p class="case-detail-lead">两场活动走同一套链路。我独立产出每场预热新闻稿，跟进商品清单、上架测试、线下现场执行和播后收尾；一套 SOP 跑完一场，下一场直接复用。</p>
      <div class="case-stats">
        <span><b>2 场</b>官方直播</span>
        <span><b>100w+</b>两场总观看</span>
        <span><b>200+</b>端手游商品</span>
      </div>

      <section class="case-node focus-panel is-live" aria-labelledby="live-focus-title">
        <header class="case-node-head">
          <span class="focus-kicker">预热 / LIVESTREAM PROMO</span>
          <div>
            <h4 id="live-focus-title">独立撰写两场直播预热稿</h4>
            <p>对接产品确认游戏内玩法和道具规则，再<strong>独立写每场手游新闻稿</strong>。稿件先给开播信息和主推商品，再讲折扣、道具用途和游戏内同步活动；同时联系平面出主视觉与商品图，发布端游和手游的预告视频。</p>
          </div>
        </header>
        <div class="case-media is-pair" style="align-items: start;">
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <div class="shot-frame" tabindex="0" role="region" aria-label="手游预热新闻稿，可上下滚动">
                <img src="assets/previews/double11-article.webp" data-original-src="assets/case/double11-article.jpg" alt="独立撰写的手游双十一新闻稿，从开播预告、商品介绍到游戏内福利" width="720" height="5855" loading="eager" fetchpriority="high" decoding="async" />
              </div>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <span class="focus-step" aria-hidden="true">01</span>
              <b>手游预热新闻稿</b><span>稿件截图拼接</span>
              <a class="shot-open" href="assets/case/double11-article.jpg" target="_blank" rel="noopener">查看长图 ↗</a>
            </figcaption>
          </figure>
          <div class="case-media">
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/double11-kv.jpg" data-shot>
                <img src="assets/previews/double11-kv.webp" data-original-src="assets/case/double11-kv.jpg" alt="大唐无双手游双十一直播福利节主视觉" width="1000" height="563" loading="lazy" decoding="async" />
              </a>
              <figcaption><span class="focus-step" aria-hidden="true">02</span><b>手游直播主视觉</b><span>对接平面出图</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/double11-teasers.jpg" data-shot>
                <img src="assets/previews/double11-teasers.webp" data-original-src="assets/case/double11-teasers.jpg" alt="左为端游、右为手游的预告文案和视频画面" width="840" height="536" loading="lazy" decoding="async" />
              </a>
              <figcaption><span class="focus-step" aria-hidden="true">03</span><b>端手游预告</b><span>左：端游 / 右：手游。发布文案与视频画面节选。</span></figcaption>
            </figure>
          </div>
        </div>

        <div class="case-media">
          <figure class="case-shot link-tag-card">
            <a class="web-link" href="https://dt.163.com/news/official/2026/12/08/21520_1322281.html" target="_blank" rel="noopener">点此跳转网页 ↗</a>
            <figcaption><span class="focus-step" aria-hidden="true">04</span><b>双十二预热稿</b><span>官网新闻稿，外链查看</span></figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node">
        <div class="case-split case-split--rev">
          <div class="case-split-copy">
        <header class="case-node-head">
          <span class="case-node-date">开播前</span>
          <div>
            <h4>整理商品库存，跟进上架测试</h4>
            <p>两场直播累计整理 <strong>200+</strong> 件商品，核对道具、价格、库存和限购。跟进 QA 先跑通一笔下单到道具到账的流程，再逐款核对上架结果。</p>
            <p>把每一步的交付物、通过标准、每日同步内容和卡点处理写进测试 SOP；双十一跑完一遍，双十二开播前直接照着检查。</p>
          </div>
        </header>
          </div>

          <ol class="case-flow" aria-label="两场直播执行链路">
            <li>
              <span class="flow-no" aria-hidden="true">01</span>
              <b>选品</b>
              <p>端手游 <strong>200+</strong> 件商品，逐款核对道具、价格、库存和限购。</p>
            </li>
            <li>
              <span class="flow-no" aria-hidden="true">02</span>
              <b>上架测试</b>
              <p>先跑通一笔下单到道具到账，再逐款确认上架结果。</p>
            </li>
            <li>
              <span class="flow-no" aria-hidden="true">03</span>
              <b>开播执行</b>
              <p>按排口播顺序和上架节奏，价格、库存异常现场兜底。</p>
            </li>
            <li>
              <span class="flow-no" aria-hidden="true">04</span>
              <b>播后复盘</b>
              <p>中奖名单、礼物寄出、数据汇总，问题写进下次的清单。</p>
            </li>
          </ol>
        </div>

        <div class="case-media is-pair">
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <div class="shot-frame" tabindex="0" role="region" aria-label="端手游商品清单，可上下滚动">
                <img src="assets/previews/double11-inventory.webp" data-original-src="assets/case/double11-inventory.jpg" alt="端游礼包与手游配图商品清单节选，包含商品名、图标、分区和道具说明" width="930" height="1559" loading="lazy" decoding="async" />
              </div>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <b>端手游商品清单</b><span>节选，省略内部编号和价格列</span>
              <a class="shot-open" href="assets/case/double11-inventory.jpg" target="_blank" rel="noopener">查看长图 ↗</a>
            </figcaption>
          </figure>
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <div class="shot-frame" tabindex="0" role="region" aria-label="直播测试 SOP，可上下滚动">
                <img src="assets/previews/double11-qa-sop.webp" data-original-src="assets/case/double11-qa-sop.jpg?v=author" alt="手游直播测试 SOP，署名陈宇萱，其他人员的姓名已打码" width="850" height="2245" loading="lazy" decoding="async" />
              </div>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <b>直播测试 SOP</b><span>署名陈宇萱，其他姓名已打码</span>
              <a class="shot-open" href="assets/case/double11-qa-sop.jpg?v=author" target="_blank" rel="noopener">查看长图 ↗</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node">
        <header class="case-node-head">
          <span class="case-node-date">直播</span>
          <div><h4>现场跟进与播后收尾</h4></div>
        </header>
        <div class="case-media is-pair">
          <article class="case-card">
            <span class="case-tag">直播中</span>
            <h4 class="case-subhead" style="margin: 8px 0;">同步跟进直播现场</h4>
            <p>开播后同步跟进两场现场进度，两场总观看 <strong>100w+</strong>。</p>
          </article>
          <article class="case-card">
            <span class="case-tag">直播后</span>
            <h4 class="case-subhead" style="margin: 8px 0;">礼物寄出与数据复盘</h4>
            <p>跟进礼物寄出，汇总两场直播数据、核算指标，问题写进下一场清单。</p>
          </article>
        </div>
        <div style="max-width: 470px; margin-top: 20px; --photo-height: clamp(190px, 55vw, 320px);">
          <div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; margin-bottom: 10px;">
            <h5 id="double11-photos-title" class="case-tag">两场直播现场 · 3 张</h5>
            <span class="case-detail-text" style="font-size: 12px;">← 左右滑动 → · 点图放大</span>
          </div>
          <div role="region" aria-labelledby="double11-photos-title" tabindex="0" style="display: flex; gap: 12px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; scrollbar-color: var(--line-strong) transparent;">
            <figure class="case-shot" style="flex: 0 0 78%; max-width: 300px; scroll-snap-align: start;">
              <a class="shot-frame" href="assets/case/double11-live-control.jpg" data-shot>
                <img src="assets/previews/double11-live-control.webp" data-original-src="assets/case/double11-live-control.jpg" alt="双十一直播的导播工作区与布景，屏幕和纸面细节已遮挡" width="1000" height="1331" loading="lazy" decoding="async" style="height: var(--photo-height); object-fit: contain; background: #0b1117;" />
              </a>
              <figcaption><b>01 / 03</b><span>双十一 · 导播工作区</span></figcaption>
            </figure>
            <figure class="case-shot" style="flex: 0 0 78%; max-width: 300px; scroll-snap-align: start;">
              <a class="shot-frame" href="assets/case/double11-live-stage.jpg" data-shot>
                <img src="assets/previews/double11-live-stage.webp" data-original-src="assets/case/double11-live-stage.jpg" alt="从侧上方拍摄的双十一直播舞台和布景" width="1000" height="1331" loading="lazy" decoding="async" style="height: var(--photo-height); object-fit: contain; background: #0b1117;" />
              </a>
              <figcaption><b>02 / 03</b><span>双十一 · 直播舞台</span></figcaption>
            </figure>
            <figure class="case-shot" style="flex: 0 0 78%; max-width: 300px; scroll-snap-align: start;">
              <a class="shot-frame" href="assets/case/double12-studio.png" data-shot>
                <img src="assets/case/double12-studio.png" alt="双十二直播棚内现场：机位、布景和桌台" width="1080" height="1437" loading="lazy" decoding="async" style="height: var(--photo-height); object-fit: contain; background: #0b1117;" />
              </a>
              <figcaption><b>03 / 03</b><span>双十二 · 棚内现场</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <a class="case-back" href="#officialContent" data-goto="officialContent">← 返回官方内容与社媒运营</a>
    
        </div>
        <aside class="case-side">
      <section class="proj-info tone-ember">
        <h4>项目信息</h4>
        <dl>
          <div><dt>项目类型</dt><dd>直播预热 / 现场执行</dd></div>
          <div><dt>我的角色</dt><dd>独立撰稿 + 现场跟进</dd></div>
          <div><dt>时间</dt><dd>2026.10 — 11</dd></div>
          <div><dt>平台</dt><dd>官网 / 公众号 / 线下</dd></div>
          <div><dt>关键节点</dt><dd>预热稿 · 选品上架 · 播后复盘</dd></div>
        </dl>
        <p class="proj-core"><span>核心能力</span>预热稿撰写、选品与上架测试、现场流程跟进。</p>
      </section>
        </aside>
      </div>
    `,
  },
  caseAnniversary: {
    en: "10TH ANNIVERSARY VERSION",
    title: "十周年资料片「十载风华」",
    html: `
      <div class="case-layout">
        <div class="case-main">
      <a class="case-back" href="#officialContent" data-goto="officialContent">← 返回官方内容与社媒运营</a>


      <p class="case-detail-kicker">网易互娱《大唐无双》· 手游十周年资料片</p>
      <h3 class="case-detail-title">从预热稿到上线，一套资料片配套宣发</h3>
      <p class="case-detail-lead">资料片「十载风华」从预热到正式落地，官网、公众号、大神三平台各出一组稿：预热、解析、上线宣传各一篇。配套做了一个预约抽奖积木活动，双端官网换肤，以及一条召回回流用户的短信。</p>

      <div class="case-stats">
        <span><b>9 篇</b>三平台稿件</span>
        <span><b>1 个</b>预约抽奖积木活动</span>
        <span><b>双端</b>官网换肤</span>
        <span><b>1 条</b>召回短信</span>
      </div>

      <section class="case-node focus-panel is-version is-hero" aria-labelledby="anni-longtext">
        <header class="case-node-head">
          <span class="focus-kicker">01 / 资料片长图文</span>
          <div>
            <h4 id="anni-longtext">先写草稿框架，再出成品长图</h4>
            <p>长图文先按福利、外观、新玩法、赛季分段写草稿，把每块要讲的更新点列清楚；成品长图用于官网和社媒发布，玩家顺着往下翻就能看完这次资料片改了什么。</p>
          </div>
        </header>
        <div class="case-media is-pair">
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <a class="shot-frame" href="assets/case/anni-draft.jpg" data-shot>
                <img src="assets/case/anni-draft.jpg" alt="十载风华资料片长图文草稿文档" width="780" height="3924" loading="lazy" decoding="async" />
              </a>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <span class="focus-step" aria-hidden="true">01</span>
              <b>草稿文档</b>
              <span>按福利、外观、玩法、赛季拆信息</span>
              <a class="shot-open" href="assets/case/anni-draft.jpg" target="_blank" rel="noopener">原图 ↗</a>
            </figcaption>
          </figure>
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <a class="shot-frame" href="assets/case/anni-final.jpg" data-shot>
                <img src="assets/case/anni-final.jpg" alt="十载风华成品资料片长图文" width="780" height="4916" loading="lazy" decoding="async" />
              </a>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <span class="focus-step" aria-hidden="true">02</span>
              <b>成品 · 资料片长图文</b>
              <span>官网与社媒发布版本</span>
              <a class="shot-open web-link" href="https://mofang.163.com/activity/3PbHBm" target="_blank" rel="noopener">点此跳转网页 ↗</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node focus-panel is-version" aria-labelledby="anni-block">
        <header class="case-node-head">
          <span class="focus-kicker">02 / 积木活动</span>
          <div>
            <h4 id="anni-block">预约抽奖活动，需求文档逐项落地</h4>
            <p>活动页由我出需求：封面主副标题和活动时间、转盘奖池（奖品、数量、概率）、任务设置（登录、累充 6 元、累充 60 元、邀请新回流）、累充回馈返场档位、资料片爆料轮播、各弹窗文案和规则说明；落地前对照测试表逐项验收。</p>
          </div>
        </header>
        <div class="case-media is-pair">
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <a class="shot-frame" href="assets/case/anni-block-doc.jpg" data-shot>
                <img src="assets/case/anni-block-doc.jpg" alt="预约抽奖积木活动需求文档：奖池、任务、回馈、弹窗与规则" width="780" height="3977" loading="lazy" decoding="async" />
              </a>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <b>活动需求文档</b><span>奖池、任务、累充回馈、弹窗文案与规则</span>
              <a class="shot-open" href="assets/case/anni-block-doc.jpg" target="_blank" rel="noopener">原图 ↗</a>
            </figcaption>
          </figure>
          <div class="case-media">
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/anni-pool.jpg" data-shot>
                <img src="assets/case/anni-pool.jpg" alt="抽奖转盘奖池奖励配置：奖品、数量、概率与类型" width="900" height="463" loading="lazy" decoding="async" />
              </a>
              <figcaption>
                <b>奖池奖励配置</b><span>8 个奖品，数量与概率逐项核对</span>
                <a class="shot-open" href="assets/case/anni-pool.jpg" target="_blank" rel="noopener">原图 ↗</a>
              </figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/anni-test.jpg" data-shot>
                <img src="assets/case/anni-test.jpg" alt="积木活动落地测试表格：页面模块与设计注意" width="900" height="465" loading="lazy" decoding="async" />
              </a>
              <figcaption>
                <b>落地测试表</b><span>上线前对照逐项验收</span>
                <a class="shot-open" href="assets/case/anni-test.jpg" target="_blank" rel="noopener">原图 ↗</a>
              </figcaption>
            </figure>
          </div>
        </div>
        <div class="case-media is-narrow is-hero">
          <div class="focus-panel is-version grad-panel">
            <div class="grad-panel-text">
              <b>活动落地页</b><span>正式上线版本，对照需求文档与测试表验收</span>
            </div>
            <a class="web-link" href="https://mofang.163.com/activity/3Pbbew" target="_blank" rel="noopener">点此跳转网页 ↗</a>
          </div>
        </div>
      </section>

      <section class="case-node focus-panel is-version" aria-labelledby="anni-site">
        <header class="case-node-head">
          <span class="focus-kicker">03 / 官网换肤</span>
          <div>
            <h4 id="anni-site">PC 和手机端官网同步换上十周年主题</h4>
            <p>资料片上线期间，官网首页换成十周年资料片主视觉，PC 端和移动端各一套版式。</p>
          </div>
        </header>
        <div class="case-media is-pair">
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <a class="shot-frame" href="assets/case/anni-pc.jpg" data-shot>
                <img src="assets/case/anni-pc.jpg" alt="PC 端官网十周年资料片换肤首页" width="1000" height="2015" loading="lazy" decoding="async" />
              </a>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <b>PC 端官网</b><span>十周年资料片主题换肤</span>
              <a class="shot-open" href="assets/case/anni-pc.jpg" target="_blank" rel="noopener">原图 ↗</a>
            </figcaption>
          </figure>
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <a class="shot-frame" href="assets/case/anni-mobile.jpg" data-shot>
                <img src="assets/case/anni-mobile.jpg?v=rose-garden135" alt="移动端官网十周年资料片换肤首页" width="420" height="616" loading="lazy" decoding="async" />
              </a>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <b>移动端官网</b><span>十周年资料片主题换肤</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="anni-sms">
        <header class="case-node-head">
          <span class="case-node-date">04 / 召回短信</span>
          <div>
            <h4 id="anni-sms">给回流用户发一条召集短信</h4>
            <p>短信讲上线信息、免费外观坐骑和抽奖，带短链直接跳活动页；注明拒收回复 R。</p>
          </div>
        </header>
        <figure class="case-shot" style="max-width: 560px;">
          <a class="shot-frame" href="assets/case/anni-sms.jpg" data-shot>
            <img src="assets/case/anni-sms.jpg" alt="十周年资料片召回短信：上线信息、免费好礼与短链" width="560" height="321" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>召回短信截图</b><span>短链跳转预约活动页</span></figcaption>
        </figure>
      </section>

      <section class="case-node" aria-labelledby="anni-sell">
        <header class="case-node-head">
          <span class="case-node-date">05 / 商店卖点图</span>
          <div>
            <h4 id="anni-sell">十周年卖点图：手机 / Pad 商店下载宣传</h4>
            <p>六张横版卖点图同步上架手机、Pad 应用商店，按首图、玩法、将星、守城、福利、外观分组；版式、截图编排与文案由我设计，人物主视觉对接平面出图。</p>
          </div>
        </header>
        <div class="vision-grid sell-grid">
          <figure class="vision-item">
            <a class="vision-frame" href="assets/case/anni-sell-1.jpg" data-shot>
              <img src="assets/case/anni-sell-1.jpg" alt="商店卖点图首图：十载无双踏歌行资料片主视觉" width="1000" height="462" loading="lazy" decoding="async" />
            </a>
            <figcaption>首图：十载无双踏歌行 · 资料片主视觉</figcaption>
          </figure>
          <figure class="vision-item">
            <a class="vision-frame" href="assets/case/anni-sell-2.jpg" data-shot>
              <img src="assets/case/anni-sell-2.jpg" alt="商店卖点图龙门镖客：镖车争锋二十人团战" width="1000" height="462" loading="lazy" decoding="async" />
            </a>
            <figcaption>龙门镖客：镖车争锋 20V20 团战</figcaption>
          </figure>
          <figure class="vision-item">
            <a class="vision-frame" href="assets/case/anni-sell-3.jpg" data-shot>
              <img src="assets/case/anni-sell-3.jpg" alt="商店卖点图将星焕新：广寒仙姬与佛魔一念" width="1000" height="462" loading="lazy" decoding="async" />
            </a>
            <figcaption>将星焕新：广寒仙姬 · 佛魔一念</figcaption>
          </figure>
          <figure class="vision-item">
            <a class="vision-frame" href="assets/case/anni-sell-4.jpg" data-shot>
              <img src="assets/case/anni-sell-4.jpg" alt="商店卖点图名将守城：南瓜夜袭守城战" width="1000" height="462" loading="lazy" decoding="async" />
            </a>
            <figcaption>名将守城：南瓜夜袭守城战</figcaption>
          </figure>
          <figure class="vision-item">
            <a class="vision-frame" href="assets/case/anni-sell-5.jpg" data-shot>
              <img src="assets/case/anni-sell-5.jpg" alt="商店卖点图十年有礼：周年抽奖福利" width="1000" height="462" loading="lazy" decoding="async" />
            </a>
            <figcaption>十年有礼：周年抽奖福利</figcaption>
          </figure>
          <figure class="vision-item">
            <a class="vision-frame" href="assets/case/anni-sell-6.jpg" data-shot>
              <img src="assets/case/anni-sell-6.jpg" alt="商店卖点图为你珍藏：免费外观任选" width="1000" height="462" loading="lazy" decoding="async" />
            </a>
            <figcaption>为你珍藏：免费外观任选</figcaption>
          </figure>
        </div>
      </section>

      <a class="case-back" href="#officialContent" data-goto="officialContent">← 返回官方内容与社媒运营</a>
    
        </div>
        <aside class="case-side">
      <section class="proj-info tone-violet">
        <h4>项目信息</h4>
        <dl>
          <div><dt>项目类型</dt><dd>版本宣发 / 互动活动</dd></div>
          <div><dt>我的角色</dt><dd>长图文 + 换肤 + 活动</dd></div>
          <div><dt>时间</dt><dd>2026.11 — 12</dd></div>
          <div><dt>平台</dt><dd>双端官网 / 公众号 / 大神</dd></div>
          <div><dt>关键节点</dt><dd>长图文 · 预约抽奖 · 双端换肤</dd></div>
        </dl>
        <p class="proj-core"><span>核心能力</span>长图文编排、官网换肤落地、活动搭建、三平台供稿。</p>
      </section>
        </aside>
      </div>
    `,
  },
  caseRoseGarden: {
    en: "ROSE GARDEN",
    title: "红桃皇后的玻璃玫瑰花园",
    html: `
      <div class="case-layout">
        <div class="case-main">
      <p class="case-detail-kicker">个人项目 · Godot 4 / Blender / 图生 3D</p>
      <h3 class="case-detail-title">一个人把《爱丽丝》里的玻璃花房做出来</h3>
      <p class="case-detail-lead">题材来自红桃皇后那句「砍掉她的头」。原著里花园是罚人的地方，玫瑰刷不红就要挨刀。我想把这儿做成一座玻璃穹顶罩住的花园，玫瑰从地缝里往外涌。我自己打了很多年游戏，玩着玩着就想知道这种能走进去的场景到底是怎么做出来的，干脆自己试一次。</p>



      <section class="case-node" aria-labelledby="rose-cover-title">
        <header class="case-node-head">
          <span class="focus-kicker">00 / 成品</span>
          <div>
            <h4 id="rose-cover-title">先看现在能玩到什么</h4>
            <p>花园里能自由走动、转视角，走近 NPC 会触发对话，茶区能坐下看一圈花，走到边界会有提示。开场是一张章节页，结尾有收束，看完还能重开。后面按顺序写：先是大纲，再是白模、建模、调参、对话，最后是打包和一段实机视频。</p>
          </div>
        </header>
        <figure class="case-shot">
          <a class="shot-frame" href="assets/case/rose-cover.jpg" data-shot>
            <img src="assets/case/rose-cover.jpg" alt="游戏内实机画面：玫瑰主路、路灯、花海、远处喷泉与任务面板" width="1280" height="722" loading="eager" fetchpriority="high" decoding="async" />
          </a>
          <figcaption><b>花园主路实机画面</b><span>游戏里直接截的，左上角是任务面板</span></figcaption>
        </figure>
      </section>

      <section class="case-node" aria-labelledby="rose-outline-title">
        <header class="case-node-head">
          <span class="case-node-date">01</span>
          <div>
            <h4 id="rose-outline-title">先写大纲：故事、分区、每样东西多大</h4>
            <p>动引擎之前先写了三页文档：想做什么、故事分几幕、花园分几个区、每样东西多大、四周怎么排。穹顶直径、茶桌高度、椅子离桌心多远，都是先在纸上定下来的，后面调的只是数值。</p>
          </div>
        </header>
        <div class="case-media is-narrow">
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-outline.jpg" data-shot>
              <img src="assets/case/rose-outline.jpg" alt="初版策划大纲三页：想做什么、故事大纲、场景分区、玩法落地、时间安排" width="1500" height="685" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>初版策划大纲（三页）</b><span>故事 → 场景分区与尺寸 → 玩法落地 → 四周排期</span></figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="rose-grey-title">
        <header class="case-node-head">
          <span class="case-node-date">02</span>
          <div>
            <h4 id="rose-grey-title">再搭白模，把比例定死</h4>
            <p>照大纲搭出来的第一版没有玫瑰，也没有材质，只有几何体。从上面看分区，站在地面看门洞和柱子挡不挡视线，再塞一堆彩色球数花海密度。穹顶最后定在 40 米直径、16.6 米高，比例不对，后面加多少装饰都白搭。</p>
          </div>
        </header>
        <div class="case-media is-trio">
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-grey1.jpg" data-shot>
              <img src="assets/case/rose-grey1.jpg" alt="第一版白模俯视图：穹顶肋架、中心喷泉、环形高台与外圈花池" width="900" height="523" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>① 俯视架构</b><span>量直径、柱子数量</span></figcaption>
          </figure>
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-grey2.jpg" data-shot>
              <img src="assets/case/rose-grey2.jpg" alt="第一版白模地面视角：门洞、地面放射线分区与贴边小花" width="900" height="604" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>② 站在地面往里看</b><span>门的开口、视线会不会被挡</span></figcaption>
          </figure>
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-grey3.jpg" data-shot>
              <img src="assets/case/rose-grey3.jpg" alt="花海雏形：一片彩色球体与蘑菇，用来判断密度" width="900" height="531" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>③ 花海雏形</b><span>只用来数密度</span></figcaption>
          </figure>
        </div>
      <section class="case-node" aria-labelledby="rose-assets-title">
        <header class="case-node-head">
          <span class="case-node-date">03</span>
          <div>
            <h4 id="rose-assets-title">从一张四视图到能走的人物</h4>
            <p>画面是先让 AI 出图，再把它变成模型。拿爱丽丝举例：豆包出四视图，正面、45 度、侧面、背面，四张脸得是同一个人；四视图丢进 Tripo 出粗模，白袍褶子、发丝那层都是它生的；Tripo 顺手把骨架也绑上，再到 Blender 里减面、把 A-pose 摆正、调朝向；最后导进 Godot 当玩家角色。</p>
            <p>光影和镜头是另一摊事，基本靠跟 Claude、GPT 一句句磨。紫光偏色、SSAO 太脏、雾太浓、镜头穿墙，我说不出术语，就把截图丢过去问这看着像哪个参数，再回 level.gd 改数值试。五千多行的脚本，报错也是这么一行行读下来的。</p>
          </div>
        </header>
        <div class="case-media is-pair">
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-fourview.jpg" data-shot>
              <img src="assets/case/rose-fourview.jpg" alt="豆包生成的爱丽丝四视图：正面、四分之三侧、侧面、背面" width="1400" height="788" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>① 豆包生的四视图</b><span>先定长相和裙摆比例</span></figcaption>
          </figure>
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-blender.jpg" data-shot>
              <img src="assets/case/rose-blender.jpg" alt="Tripo 中的爱丽丝模型与自动绑好的骨架，模型信息显示 823035 顶点、274345 三角面" width="941" height="680" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>② Tripo 出模就带骨架</b><span>82 万顶点，减面后再调姿势</span></figcaption>
          </figure>
        </div>
        <p class="case-note">往后每一步都是这套：出粗模、减面、贴图降到 2K、拖进 Godot。玫瑰、茶椅、喷泉、真理时钟、蘑菇、茶杯茶碟、扑克牌头 NPC，二十来件资产都这样做的，单件最高到过 <strong>560 万顶点</strong>（喷泉）、<strong>194 万三角面</strong>（茶椅）。AI 给不了判断，比如花瓣要多厚、椅子腿多细、茶杯离桌沿多远才不像悬空。</p>
        <div class="case-media is-narrow">
<figure class="case-shot">
        <a class="shot-frame" href="assets/case/rose-assets.jpg" data-shot>
          <img src="assets/case/rose-assets.jpg" alt="四格拼图：Tripo 里的茶椅与资产记录墙、混元里的喷泉与钟和蘑菇、单朵玫瑰模型、扑克牌头 NPC 三视图" width="1600" height="1000" loading="lazy" decoding="async" />
        </a>
        <figcaption><b>建模记录与成品对照</b><span>上：茶椅、喷泉；下：玫瑰、扑克牌头 NPC</span></figcaption>
      </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="rose-param-title">
        <header class="case-node-head">
          <span class="case-node-date">04</span>
          <div>
            <h4 id="rose-param-title">把「感觉不对」拆成能改的参数</h4>
            <p>调这个花园花的时间比建模还多。我干活有个习惯：觉得哪里不对，就去代码里找那个能改的数，而不是说一句「再好看点」。</p>
          </div>
        </header>
        <div class="case-table-wrap">
          <table class="case-table">
            <thead><tr><th>我的原话</th><th>落到参数上</th></tr></thead>
            <tbody>
              <tr><td>光太紫了，像加了滤镜</td><td>平行光从 0.72 的紫调回 1.0 / 0.90 / 0.74，环境光强度降 0.15</td></tr>
              <tr><td>椅子像个玩具，人嵌在里头</td><td>茶区整体缩放 1.18 → 0.70，座面高 0.47m，对齐爱丽丝 1.6m 身高</td></tr>
              <tr><td>坐下以后镜头怼后脑勺</td><td>椅子移到独立碰撞层，相机弹簧臂只碰静态层</td></tr>
              <tr><td>人插进桌沿，茶具悬空</td><td>椅子离桌心 1.09m → 1.30m，桌沿到椅面留 0.2m</td></tr>
              <tr><td>中文全是方块</td><td>字体从系统字体换成打包进工程的霞鹜文楷</td></tr>
            </tbody>
          </table>
        </div>
        <p class="case-note">上面每一条，最开始都只是一句吐槽，最后都变成了一个具体的数。</p>
      </section>

      <section class="case-node" aria-labelledby="rose-talk-title">
        <header class="case-node-head">
          <span class="case-node-date">05</span>
          <div>
            <h4 id="rose-talk-title">每个能聊的 NPC，前后两套话</h4>
            <p>能对话的 NPC 不止一个，任务没做完时是一套话，做完回来再聊，首句就换另一句。这里只截了牌园丁红桃三当例子：第一次他嫌你踩了他刚刷的漆，任务面板从 0/3 走到 1/3；这圈聊完再回去，他开口的第一句话就不一样了。改这个不是为了塞彩蛋，是想让对话说得通，一个刚跟你吵过的人，下一句又热情招呼，看着就假。</p>
            <p>我自己也喜欢这种。以前玩到会记得你做过什么的游戏，回头发现台词变了，当时挺震的，就想在自己的场景里也放一点。</p>
            <p class="case-note">还有个彩蛋：中间那座真理时钟出自很喜欢的一部小说，台词是照原句改的，「真理时钟尊重一切真理，你只能选择成为真理，或击溃真理」。</p>
          </div>
        </header>
        <div class="case-media is-pair" style="align-items: start;">
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-talk-diff.jpg" data-shot>
              <img src="assets/case/rose-talk-diff.jpg" alt="牌园丁红桃三对话前后对比：交互完成前首句与完成后的首句不同" width="1505" height="1280" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>同一个 NPC 的两次首句</b><span>上：交互完成前；下：任务推进之后</span></figcaption>
          </figure>
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-talk-ui.jpg" data-shot>
              <img src="assets/case/rose-talk-ui.jpg" alt="对话框样式：左侧名字签、一行台词、底部选择与离开提示" width="1277" height="718" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>对话框长什么样</b><span>名字签 + 一句台词，按 1/2/3 选回答，F 离开</span></figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="rose-open-title">
        <header class="case-node-head">
          <span class="case-node-date">06</span>
          <div>
            <h4 id="rose-open-title">开场和结尾单独做了，没套模板</h4>
            <p>启动图没用引擎默认的那张，自己做了一张黑底金字的章节页：「本章地点 · 红桃皇后的玫瑰花房」，下面一条细金线和英文副标题。结尾也不是直接关窗口，黑场，一句收束的话，过几秒才允许按 F 重开，免得手一快把结局按过去。</p>
          </div>
        </header>
        <div class="case-media is-pair">
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-splash.jpg" data-shot>
              <img src="assets/case/rose-splash.jpg" alt="游戏启动章节页：黑底金字，写着本章地点 红桃皇后的玫瑰花房" width="1400" height="788" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>入场章节页</b><span>自己画的，配了中文章节行</span></figcaption>
          </figure>
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/rose-ending.jpg" data-shot>
              <img src="assets/case/rose-ending.jpg" alt="结尾页：黑底写着感谢你的试玩、陈宇萱，下方提示按 F 重新体验" width="1277" height="717" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>结尾页</b><span>黑场几秒后才允许按 F 重开</span></figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="rose-code-title">
        <header class="case-node-head">
          <span class="case-node-date">07</span>
          <div>
            <h4 id="rose-code-title">这五千行里，挑一段能看懂的</h4>
            <p>网页版和手机上打开时，虚拟摇杆不是我在场景里一个个摆的，是脚本判断完自己挂上去的。先看是不是网页版、机器有没有触屏，桌面上打开就直接 return，这段根本不跑；过了这关再去场景树里找玩家节点，找不到就翻子节点，碰到 CharacterBody3D 就当玩家；最后把摇杆脚本 new 出来挂进去，再把玩家交给它。</p>
          </div>
        </header>

        <figure class="code-card">
          <figcaption class="code-head"><b>level.gd</b><span>func _build_touch() · 只有触屏端会走到这里</span></figcaption>
          <pre class="code-body"><code><span class="tk-k">func</span> _build_touch() -&gt; <span class="tk-k">void</span>:
	<span class="tk-k">var</span> is_web := <span class="tk-b">OS</span>.has_feature(<span class="tk-s">"web"</span>)
	<span class="tk-k">var</span> has_touch := <span class="tk-b">DisplayServer</span>.is_touchscreen_available()
	<span class="tk-k">var</span> forced := <span class="tk-k">false</span>
	<span class="tk-k">if</span> is_web <span class="tk-k">and</span> <span class="tk-b">Engine</span>.has_singleton(<span class="tk-s">"JavaScriptBridge"</span>):
		<span class="tk-k">pass</span>
	<span class="tk-k">if</span> <span class="tk-k">not</span> (is_web <span class="tk-k">and</span> (has_touch <span class="tk-k">or</span> forced)):
		<span class="tk-k">return</span>
	<span class="tk-k">var</span> p := get_tree().get_first_node_in_group(<span class="tk-s">"player"</span>)
	<span class="tk-k">if</span> p == <span class="tk-k">null</span>:
		<span class="tk-k">for</span> c <span class="tk-k">in</span> get_children():
			<span class="tk-k">if</span> c <span class="tk-k">is</span> <span class="tk-b">CharacterBody3D</span>:
				p = c
	<span class="tk-k">if</span> p == <span class="tk-k">null</span>:
		<span class="tk-k">return</span>
	<span class="tk-k">var</span> ui = load(<span class="tk-s">"res://scripts/touch_ui.gd"</span>).new()
	add_child(ui)
	ui.setup(p)</code></pre>
        </figure>
        <p class="case-note">挑这段是因为它最能说明问题：一个功能要不要开，先看运行环境，再看设备能力，最后才去场景里找人，而不是一股脑全跑一遍。</p>
      </section>

      <section class="case-node" aria-labelledby="rose-result-title">
        <header class="case-node-head">
          <span class="case-node-date">08</span>
          <div>
            <h4 id="rose-result-title">结果：别人拿到能直接玩</h4>
            <p>Windows 145MB、Mac 165MB，双击就能玩。场景资源 1100 多个，主脚本五千多行，都是自己写的。朋友说电脑带不动，就加了 <strong>F1 三档画质</strong>：低档关阴影、关 SSAO、关辉光、渲染 70%，中档留阴影和 2x 抗锯齿，高档不动。选择会记住，下次进来还是上次那档。打包从 689MB 压到 145MB。</p>
          </div>
        </header>
        <div class="case-stats">
          <span><b>145MB</b>Windows 可玩包</span>
          <span><b>3</b>档画质可切</span>
          <span><b>689MB → 145MB</b>打包体积</span>
        </div>
        <div class="case-media is-narrow">
          <figure class="case-shot case-video">
            <video controls preload="none" playsinline poster="assets/case/rose-walk-poster.jpg" width="1152" height="646">
              <source src="assets/case/rose-garden-walkthrough.mp4" type="video/mp4" />
              你的浏览器不支持视频播放，可<a href="assets/case/rose-garden-walkthrough.mp4">下载 mp4</a>。
            </video>
            <figcaption><b>68 秒全流程（带声音）</b><span>开局 F1 切低/中/高画质 → WASD 走动、Shift 快走 → 接任务、三段对话 → 任务完成提示 → 结尾页，BGM 是我自己配进游戏里的</span></figcaption>
          </figure>
        </div>
      </section>

      <p class="case-detail-text case-related">这个 demo 有多大：一座 40 米直径的穹顶、二十来件自己做的资产、三个能聊的 NPC、一张能坐下的茶桌，加上开场章节页和结尾页。大纲、白模、建模、脚本、BGM 都是我一个人弄的。</p>

      <a class="case-back" href="#works" data-goto="works">← 返回作品</a>
    
        </div>
        <aside class="case-side">
      <section class="proj-info tone-rose">
        <h4>项目信息</h4>
        <dl>
          <div><dt>项目类型</dt><dd>独立开发 / 3D Demo</dd></div>
          <div><dt>我的角色</dt><dd>全流程（个人项目）</dd></div>
          <div><dt>时间</dt><dd>2026</dd></div>
          <div><dt>平台</dt><dd>Godot 4 / Blender / Tripo</dd></div>
          <div><dt>关键节点</dt><dd>白模 · 可玩包 · 三档画质</dd></div>
        </dl>
        <p class="proj-core"><span>核心能力</span>关卡与交互搭建、AI 图生 3D、材质与灯光、性能分档。</p>
      </section>
        </aside>
      </div>
    `,
  },
  caseStarPlan: {
    en: "STAR PLAN",
    title: "星推计划 · 达人激励与招募",
    html: `
      <div class="case-layout">
        <div class="case-main">
      <p class="case-detail-kicker">网易互娱《大唐无双》· 抖音创作者合作</p>
      <h3 class="case-detail-title">游戏开新区，怎么请创作者来做内容</h3>
      <p class="case-detail-lead">《大唐无双》每月会邀请抖音主播和视频作者做游戏内容。12 月要宣传周年庆新区，我参与调整当期的创作激励，负责写招募稿、跟进设计成稿。我先想的是：一个没有参加过的创作者，看到这张图，知不知道这次可以拍什么、去哪里报名？</p>

      <section class="case-node focus-panel is-version" aria-labelledby="star-materials">
        <header class="case-node-head">
          <span class="focus-kicker">01 / 招募物料</span>
          <div>
            <h4 id="star-materials">我写的稿和做出来的招募长图</h4>
            <p>我把活动时间和报名放在前面，直播和短视频分开写。这样读者先知道这期在招什么，再往下找和自己有关的部分。设计供应商按稿出图，我负责对接和核对信息。</p>
          </div>
        </header>
        <div class="case-media is-pair">
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <div class="shot-frame" tabindex="0" role="region" aria-label="招募文案长图，可上下滚动">
                <img src="assets/case/koc-brief-public.jpg" alt="我写的招募文案，五页按原顺序拼成长图" width="720" height="3346" loading="lazy" decoding="async" />
              </div>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <b>我写的招募文案</b><span>五页拼接 · 金额已遮挡</span>
              <a class="shot-open" href="assets/case/koc-brief-public.jpg" target="_blank" rel="noopener">查看整张长图 ↗</a>
            </figcaption>
          </figure>
          <figure class="case-shot is-scroll">
            <div class="shot-box">
              <div class="shot-frame" tabindex="0" role="region" aria-label="招募成稿长图，可上下滚动">
                <img src="assets/case/koc-full-public.jpg" alt="供应商按招募文案设计的星推计划第十六期整张长图" width="750" height="6192" loading="lazy" decoding="async" />
              </div>
              <span class="shot-hint">图内可上下滚动</span>
            </div>
            <figcaption>
              <b>供应商设计的招募成稿</b><span>整张长图 · 二维码和金额已遮挡</span>
              <a class="shot-open" href="assets/case/koc-full-public.jpg" target="_blank" rel="noopener">查看整张长图 ↗</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="star-audit">
        <header class="case-node-head">
          <span class="case-node-date">02</span>
          <div>
            <h4 id="star-audit">招募发出去以后，我还会看达人实际拍了什么</h4>
            <p>往期活动里，我抽查了 <strong>151</strong> 条投稿，其中 <strong>2</strong> 条没有通过。除了核对视频和招募主题是否一致，我也会去看玩家在话题里聊什么。有些玩家反复问的问题，可以留给下一期做选题。</p>
          </div>
        </header>
        <figure class="case-shot">
          <a class="shot-frame" href="assets/case/koc-review.png" data-shot>
            <img src="assets/previews/koc-review.webp" data-original-src="assets/case/koc-review.png" alt="稿件审核台示例，可核对话题、播放量和审核结果" width="1832" height="780" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>稿件审核台</b><span>后台界面示例，创作者信息已遮挡</span></figcaption>
        </figure>
      </section>

      <section class="case-node" aria-labelledby="star-watch">
        <header class="case-node-head">
          <span class="case-node-date">03</span>
          <div>
            <h4 id="star-watch">活动跑起来之后，我每天刷一遍话题</h4>
            <p>每天按「最新发布」翻一遍话题，看片子和评论区：搬运、跑题、口播敷衍算低质，集中差评、带节奏算风向不对。碰到就当天同步组内，再定要不要让供应商去提醒作者改或是下架。</p>
          </div>
        </header>
        <figure class="case-shot">
          <a class="shot-frame" href="assets/case/star-topic.jpg" data-shot>
            <img src="assets/case/star-topic.jpg" alt="抖音搜索大唐无双，筛选按最新发布排列，逐条查看话题下的新投稿" width="1100" height="233" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>话题巡检</b><span>搜索页按「最新发布」排序，逐条过新投稿</span></figcaption>
        </figure>
      </section>

      <p class="case-detail-text case-related"><a href="#caseCodeData" data-goto="caseCodeData">相关案例：礼包码对账与结算审核 →</a></p>

      <a class="case-back" href="#creatorWork" data-goto="creatorWork">← 返回达人合作与创作运营</a>
    
        </div>
        <aside class="case-side">
      <section class="proj-info tone-blue">
        <h4>项目信息</h4>
        <dl>
          <div><dt>项目类型</dt><dd>达人招募 / 投稿抽审</dd></div>
          <div><dt>我的角色</dt><dd>招募文案 + 审核</dd></div>
          <div><dt>时间</dt><dd>2026.12</dd></div>
          <div><dt>平台</dt><dd>抖音</dd></div>
          <div><dt>关键节点</dt><dd>招募长图 · 151 条投稿抽审</dd></div>
        </dl>
        <p class="proj-core"><span>核心能力</span>招募文案与长图跟进、投稿抽样审核。</p>
      </section>
        </aside>
      </div>
    `,
  },
  caseKocKol: {
    en: "KOC / KOL COOPERATION",
    title: "KOC / KOL 相关",
    html: `
      <div class="case-layout">
        <div class="case-main">
      <a class="case-back" href="#creatorWork" data-goto="creatorWork">← 返回达人合作与创作运营</a>


      <p class="case-detail-kicker">网易互娱《大唐无双》· 黄金战斗服新区 / KOL 与 KOC 运营</p>
      <h3 class="case-detail-title">从建联到算 CPM，把站外曝光拉满</h3>
      <p class="case-detail-lead">新区上线前要一批达人视频。供应商给一份名单，我从里面筛人、写 brief、盯大纲脚本和成片，发布后在评论区发礼包码，最后按平台把播放和 CPM 拉平看一遍。20 位游戏直播博主和高粉 coser 建联下来，抖音端累计曝光 4000w+。下面按这条链路的顺序走一遍。</p>

      <div class="case-stats">
        <span><b>20 位</b>达人建联</span>
        <span><b>4000w+</b>抖音曝光</span>
        <span><b>+30%</b>KOC 活动参与</span>
        <span><b>CPM 1.9</b>最低</span>
      </div>

      <section class="case-node focus-panel is-version" aria-labelledby="koc-pick">
        <header class="case-node-head">
          <span class="focus-kicker">01 / 筛人</span>
          <div>
            <h4 id="koc-pick">先看 CPM，再谈合不合适</h4>
            <p>名单是供应商按品类一次给过来的，能不能用看四件事：粉丝量、近 6 个月有没有合作过、平台 15 日 CPM、报价和内容形式对不对得上。粉丝量高的不一定便宜，CPM 才是能横向比的那一个数。下面这张只是名单的一部分。</p>
          </div>
        </header>
        <div class="case-media">
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/koc-sel.jpg" data-shot>
              <img src="assets/case/koc-sel.jpg?v=rose-garden135" alt="飞书达人筛选表：审核意见、主平台与发布账号、主页链接、粉丝数、是否历史合作、15 日 CPM、报价备注，初次报价一列已遮挡" width="1904" height="951" loading="lazy" decoding="async" />
            </a>
            <figcaption>
              <span class="focus-step" aria-hidden="true">01</span>
              <b>筛选台账</b>
              <span>粉丝量、历史合作、CPM 放在一张表里横向比 · 初次报价已遮挡</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="koc-brief">
        <header class="case-node-head">
          <span class="case-node-date">02</span>
          <div>
            <h4 id="koc-brief">brief 要写到不用猜</h4>
            <p>版本信息、受众、硬性要求、节点，全写进 brief：9 月 11 日开服、16 年的群战 MMO、核心玩家 30–39 岁男性；cos 服画面要占一半时长、外景或相机拍摄、变装要有反差；8 月 28 日交脚本、9 月 4 日初审、9 月 10–12 日发布；必带两个话题，评论区要发礼包码。</p>
          </div>
        </header>
        <div class="case-media is-pair is-equal">
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/koc-brief-a.jpg" data-shot>
              <img src="assets/case/koc-brief-a.jpg" alt="brief 节选：版本信息、上线时间与目标受众" width="898" height="464" loading="lazy" decoding="async" />
            </a>
            <figcaption><span class="focus-step" aria-hidden="true">01</span><b>版本与受众</b><span>新区名、开服时间、玩家画像</span></figcaption>
          </figure>
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/koc-brief-b.jpg" data-shot>
              <img src="assets/case/koc-brief-b.jpg" alt="brief 节选：cos 服时长、拍摄要求、提审与发布节点、评论区礼包码" width="929" height="687" loading="lazy" decoding="async" />
            </a>
            <figcaption><span class="focus-step" aria-hidden="true">02</span><b>内容与节点</b><span>画面要求、三审时间、话题与评论码</span></figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="koc-track">
        <header class="case-node-head">
          <span class="case-node-date">03</span>
          <div>
            <h4 id="koc-track">大纲、脚本、成片，一次都不省</h4>
            <p>十几位达人一人一行，大纲、脚本、成片分三列审，意见直接写在格子里：「变装前可爱风、变装后要反差」「补经济系统和养成保值」。cos 服六套分下去，跟往期视频不重样，用前先确认档期和邮寄地址。</p>
          </div>
        </header>
        <figure class="case-shot">
          <a class="shot-frame" href="assets/case/koc-track.jpg" data-shot>
            <img src="assets/case/koc-track.jpg" alt="达人内容审核台账：大纲、脚本、成片三列与逐条修改意见" width="1100" height="395" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>三审台账</b><span>大纲 / 脚本 / 成片逐条过 · 截图为节选 · 快递单号已遮挡</span></figcaption>
        </figure>
      </section>

      <section class="case-node focus-panel is-version" aria-labelledby="koc-cpm">
        <header class="case-node-head">
          <span class="focus-kicker">04 / 归因</span>
          <div>
            <h4 id="koc-cpm">播放、CPM 和礼包码，最后要能对上</h4>
            <p>每条视频在抖音、快手、B 站、小红书、网易大神、网易云音乐分发，播放、点赞、评论、收藏、转发分平台记，CPM 按平台各算一次，再合一个全平台均值。评论区同步发礼包码，玩家在哪里兑换、换了多少，后台能对到具体是哪条视频带来的。</p>
          </div>
        </header>

        <div class="kpi-row">
          <div class="kpi kpi-1"><b>4000w+</b><span>抖音端累计曝光</span></div>
          <div class="kpi kpi-2"><b>1.9</b><span>最低单条 CPM（元 / 千次）</span></div>
          <div class="kpi kpi-3"><b>+30%</b><span>KOC 活动参与量</span></div>
          <div class="kpi kpi-4"><b>+50%</b><span>KOC 活动曝光</span></div>
        </div>

        <figure class="case-shot">
          <a class="shot-frame" href="assets/case/koc-cpm.jpg" data-shot>
            <img src="assets/case/koc-cpm.jpg" alt="达人发布数据表：各平台播放量、互动数据与 CPM" width="1200" height="507" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>发布数据与 CPM</b><span>截取其中 6 条 · 合作价格已遮挡</span></figcaption>
        </figure>

        <p class="kpi-note"><b>CPM 压到 1.9，不是把单价谈下来就完事。</b>这个数得拆开看：保量条按「抖快双平台 15 日 CPM 50」结算，不保量条单条能差出十倍，把直播和共创带出来的自然曝光一起算进去，最低的那条才落到 1.9。所以结算按保量口径走，不保量的进下一轮名单前先压价或者直接换人；报价、保量、算不算自然流量三件事在 brief 阶段就写死，发布之后才有得归因。</p>
      </section>

      <section class="case-node" aria-labelledby="koc-coop">
        <header class="case-node-head">
          <span class="case-node-date">05</span>
          <div>
            <h4 id="koc-coop">素材再剪一版，挂官号共创</h4>
            <p>达人的成片会再剪一版，挂官号共创发布：播放记在官号上，达人的粉丝也能顺着点进来。共创条的点赞从几千到几万，是这批内容在官号侧的第二轮曝光。</p>
          </div>
        </header>
        <figure class="case-shot">
          <a class="shot-frame" href="assets/case/koc-coop.jpg" data-shot>
            <img src="assets/case/koc-coop.jpg" alt="官号与达人共创发布的视频截图节选" width="1000" height="357" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>官号共创</b><span>节选 4 条 · 点赞量级从几千到 4.5w</span></figcaption>
        </figure>
      </section>

      <section class="case-node" aria-labelledby="koc-assets">
        <header class="case-node-head">
          <span class="case-node-date">06</span>
          <div>
            <h4 id="koc-assets">素材不只发一次，进库再分发</h4>
            <p>达人和共创的成片按角色、剧情、玩点切片打标，用 AI Agent 搭成营销短视频素材库，按投放场景自动出不同时长和文案的版本，下次活动直接调用。素材复用起来之后，累计曝光 +60%，转化率 +30%。</p>
          </div>
        </header>
      </section>

      <p class="case-detail-text case-related">能复用的是这条链路：筛人有口径、brief 有硬指标、三次审留记录、发布后有平台级 CPM、素材还能进库再分发。换新区时名单和模板改一下版本信息就能接着用。</p>
      <p class="case-detail-text case-related"><a href="#caseStarPlan" data-goto="caseStarPlan">相关案例：星推计划 · 达人激励与招募 →</a></p>

      <a class="case-back" href="#creatorWork" data-goto="creatorWork">← 返回达人合作与创作运营</a>
    
        </div>
        <aside class="case-side">
      <section class="proj-info tone-violet">
        <h4>项目信息</h4>
        <dl>
          <div><dt>项目类型</dt><dd>达人投放 / 内容审核</dd></div>
          <div><dt>我的角色</dt><dd>达人对接</dd></div>
          <div><dt>时间</dt><dd>2026.10 — 2027.01</dd></div>
          <div><dt>平台</dt><dd>抖音 / B 站 / 小红书</dd></div>
          <div><dt>关键节点</dt><dd>20 位建联 · 三审上线 · CPM 结算</dd></div>
        </dl>
        <p class="proj-core"><span>核心能力</span>筛人比价、brief 撰写、内容三审、评论区发码、CPM 归因。</p>
      </section>
        </aside>
      </div>
    `,
  },
  casePersonalAccount: {
    en: "PERSONAL ACCOUNT",
    title: "个人兴趣 · Cosplay",
    html: `
      <a class="case-back" href="#creatorWork" data-goto="creatorWork">← 返回达人合作与创作运营</a>

      <p class="case-detail-kicker">个人爱好 · cos / 二次元 / 拍照记录</p>
      <h3 class="case-detail-title">一些我喜欢的角色，和我自己的账号记录</h3>
      <p class="case-detail-lead">Cos 是我坚持了十年的爱好。出喜欢的角色时，会觉得他们好像真的在这个世界上出现了一小会儿。我也是 B 站九年用户，出过的角色来源也很杂：EVA、银魂、棋魂、天官赐福、异形舞台、女神异闻录 5、魔道祖师、Re:0、鬼灭之刃……</p>

      <section class="personal-hero-card" aria-label="明日香 cos 视觉引导">
        <a class="personal-hero-photo" href="assets/case/personal-asuka-hero.jpg" data-shot>
          <img src="assets/previews/personal-asuka-hero.webp?v=rose-garden187" data-original-src="assets/case/personal-asuka-hero.jpg?v=rose-garden187" alt="夕阳下的明日香 cos 剪影照片" width="1200" height="675" loading="eager" fetchpriority="high" decoding="async" />
        </a>
        <div class="personal-hero-copy">
          <span class="work-kicker">HOBBY 01 / COSPLAY</span>
          <h4>给生活留一点不属于自己的时间</h4>
          <p>我很喜欢这张图，所以想把它放在最前面。它不需要解释太多，只是很像我喜欢 cos 的原因：有一小段时间，可以站在另一个故事里。</p>
        </div>
      </section>

      <section class="case-node" aria-labelledby="personal-script-title">
        <header class="case-node-head">
          <span class="case-node-date">01</span>
          <div>
            <h4 id="personal-script-title">拍照前写的一点构思</h4>
            <p>这是拍明日香之前整理的 PDF。我会先找参考图，再把可能的场景、构图、动作写下来。不是很正式的方案，更像是给自己看的拍摄备忘。</p>
          </div>
        </header>
        <div class="personal-script-grid">
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/personal-asuka-script-01.jpg" data-shot>
              <img src="assets/previews/personal-asuka-script-01.webp" data-original-src="assets/case/personal-asuka-script-01.jpg" alt="明日香拍摄脚本第一页：照片色调、横屏过道、礁石等参考" width="520" height="796" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>脚本 01</b><span>整体色调和横屏构图参考</span></figcaption>
          </figure>
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/personal-asuka-script-02.jpg" data-shot>
              <img src="assets/previews/personal-asuka-script-02.webp" data-original-src="assets/case/personal-asuka-script-02.jpg" alt="明日香拍摄脚本第二页：同过道、灯塔、楼梯等场景参考" width="520" height="793" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>脚本 02</b><span>场景补拍和动作提示</span></figcaption>
          </figure>
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/personal-asuka-script-03.jpg" data-shot>
              <img src="assets/previews/personal-asuka-script-03.webp" data-original-src="assets/case/personal-asuka-script-03.jpg" alt="明日香拍摄脚本第三页：明日香台词和情绪参考" width="520" height="738" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>脚本 03</b><span>台词、表情和情绪关键词</span></figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="personal-account-title">
        <header class="case-node-head">
          <span class="case-node-date">02</span>
          <div>
            <h4 id="personal-account-title">发在个人账号里的几条</h4>
            <p>账号截图放在一起看会更直观。每条我都会按角色或照片的感觉去想标题，BGM 也会特意选贴合当时画面的：有些偏台词感，有些偏氛围，有些就是想让人第一眼被角色抓住。</p>
          </div>
        </header>
        <div class="personal-phone-grid" aria-label="账号内容截图">
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/personal-post_01.jpg" data-shot>
                <img src="assets/previews/personal-post_01.webp" data-original-src="assets/case/personal-post_01.jpg" alt="抖音 cos 作品截图：我是天使相关标题" width="720" height="1281" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>10.16</b><span>1213 播放 / 416 点赞</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/personal-post_02.jpg" data-shot>
                <img src="assets/previews/personal-post_02.webp" data-original-src="assets/case/personal-post_02.jpg" alt="抖音 cos 作品截图：跟我一起下地狱也算上天堂了" width="720" height="1281" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>09.25</b><span>773 播放 / 200 点赞</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/personal-post_03.jpg" data-shot>
                <img src="assets/previews/personal-post_03.webp" data-original-src="assets/case/personal-post_03.jpg" alt="抖音 cos 作品截图：公主病相关标题" width="720" height="1281" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>09.24</b><span>1658 播放 / 509 点赞</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/personal-post_04.jpg" data-shot>
                <img src="assets/previews/personal-post_04.webp" data-original-src="assets/case/personal-post_04.jpg" alt="抖音 cos 作品截图：R3 好不好你好不好" width="720" height="1281" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>09.22</b><span>1525 播放 / 545 点赞</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/personal-post_05.jpg" data-shot>
                <img src="assets/previews/personal-post_05.webp" data-original-src="assets/case/personal-post_05.jpg" alt="抖音 cos 作品截图：左滑上妆" width="720" height="1227" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>11.10</b><span>886 播放 / 152 点赞</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/personal-post_06.jpg" data-shot>
                <img src="assets/previews/personal-post_06.webp" data-original-src="assets/case/personal-post_06.jpg" alt="抖音 cos 作品截图：银魂相关内容" width="720" height="1274" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>10.11</b><span>605 播放 / 197 点赞</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/personal-post_07.jpg" data-shot>
                <img src="assets/previews/personal-post_07.webp" data-original-src="assets/case/personal-post_07.jpg" alt="抖音图文分析页截图：明日香 cos 作品" width="720" height="1558" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>09.24</b><span>3814 浏览 / 603 点赞</span></figcaption>
            </figure>
            <figure class="case-shot">
              <a class="shot-frame" href="assets/case/personal-post_08.jpg" data-shot>
                <img src="assets/previews/personal-post_08.webp" data-original-src="assets/case/personal-post_08.jpg" alt="抖音图文分析页截图：明日香 cos 作品" width="720" height="1558" loading="lazy" decoding="async" />
              </a>
              <figcaption><b>10.01</b><span>5235 浏览 / 882 点赞</span></figcaption>
            </figure>
        </div>
      </section>

      <section class="case-node" aria-labelledby="personal-bilibili-title">
        <header class="case-node-head">
          <span class="case-node-date">03</span>
          <div>
            <h4 id="personal-bilibili-title">早期漫展和 B 站九年</h4>
            <p>这些是很早期的漫展和 cos 存档。和 B 站九年放在一起，是想说明这件事不是临时兴趣，而是从很早就一直在我的生活里。</p>
          </div>
        </header>
        <div class="personal-bilibili-block">
          <figure class="case-shot personal-bilibili-shot">
            <a class="shot-frame" href="assets/case/personal-bilibili-9y.jpg" data-shot>
              <img src="assets/previews/personal-bilibili-9y.webp" data-original-src="assets/case/personal-bilibili-9y.jpg" alt="B 站注册日九周年截图" width="720" height="800" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>注册日 9 周年</b><span>2017.10.14 — 2026.10.14</span></figcaption>
          </figure>
          <figure class="case-shot personal-bilibili-shot">
            <a class="shot-frame" href="assets/case/personal-archive-2019.jpg" data-shot>
              <img src="assets/previews/personal-archive-2019.webp" data-original-src="assets/case/personal-archive-2019.jpg" alt="2019 年早期漫展 cos 存档截图" width="720" height="1013" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>早期漫展存档</b><span>2019 年夏天</span></figcaption>
          </figure>
          <figure class="case-shot personal-bilibili-shot">
            <a class="shot-frame" href="assets/case/personal-archive-2020.jpg" data-shot>
              <img src="assets/previews/personal-archive-2020.webp" data-original-src="assets/case/personal-archive-2020.jpg" alt="2019 至 2020 年早期 cos 存档截图" width="720" height="1210" loading="lazy" decoding="async" />
            </a>
            <figcaption><b>早期 cos 存档</b><span>2019—2020</span></figcaption>
          </figure>
        </div>
        <div class="case-grid is-3">
          <article class="case-cell">
            <span class="case-tag">时间</span>
            <h5>很早就开始了</h5>
            <p>从漫展、宅舞和角色扮演开始，慢慢变成一直保留的爱好。</p>
          </article>
          <article class="case-cell">
            <span class="case-tag">IP</span>
            <h5>出过的 IP 很杂</h5>
            <p>EVA、银魂、棋魂、天官赐福、异形舞台、P5、魔道祖师、Re:0、鬼灭之刃都有。</p>
          </article>
          <article class="case-cell">
            <span class="case-tag">表达</span>
            <h5>标题和 BGM 都要贴角色</h5>
            <p>不是随便配一首热门歌，而是看这张照片适合什么情绪、什么节奏。</p>
          </article>
        </div>
      </section>

      <a class="case-back" href="#creatorWork" data-goto="creatorWork">← 返回达人合作与创作运营</a>
    `,
  },
  caseCodeData: {
    en: "REDEEM DATA",
    title: "礼包码对账与结算审核",
    html: `
      <div class="case-layout">
        <div class="case-main">
      <p class="case-detail-kicker">网易互娱《大唐无双》· 2026 年 4–10 月激活数据</p>
      <h3 class="case-detail-title">五批礼包码，用掉了多少，来的是哪些玩家</h3>
      <p class="case-detail-lead">玩家兑换达人发出的礼包码后，后台会留下激活记录。我把五批数据放到同一个工作簿，分开看激活量和玩家构成，也把需要复核的记录单独标出来。</p>
      <div class="case-stats">
        <span><b>12,687</b>行激活记录，含待复核记录</span>
        <span><b>272</b>个礼包码 · 5 个批次</span>
        <span><b>1,732</b>行标记待复核，占 13.7%</span>
      </div>

      <section class="case-node focus-panel is-version" aria-labelledby="redeem-review">
        <header class="case-node-head">
          <span class="focus-kicker">01 / 数据结果</span>
          <div>
            <h4 id="redeem-review">激活最多的一批，新用户占比只有 12.7%</h4>
            <p>9–10 月有 <strong>4,397</strong> 行激活记录，五批里最多；6–7 月是 <strong>3,605</strong> 行，新用户占比却达到 <strong>55.6%</strong>。做月度复盘时，我把激活量和新用户占比放在一起看，免得把老玩家和回流玩家的参与都算成拉新。</p>
            <p>五批合计，新用户 <strong>4,483</strong> 条、活跃老用户 <strong>4,454</strong> 条、回流用户 <strong>3,750</strong> 条。8 月有 <strong>78 个码没有激活记录</strong>（共 80 个），我会先对发放记录，不把零激活直接归为投放效果差。</p>
          </div>
        </header>
        <div class="case-media is-pair is-evidence" aria-label="数据图表，点图可放大">
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/chart-batch.png" data-shot>
              <img src="assets/previews/chart-batch.webp" data-original-src="assets/case/chart-batch.png" alt="五个批次的激活量与新用户占比，9–10 月激活量最高，6–7 月新用户占比最高" width="865" height="688" decoding="async" />
            </a>
            <figcaption><b>五批激活对比</b><span>点图放大 ↗</span></figcaption>
          </figure>
          <figure class="case-shot">
            <a class="shot-frame" href="assets/case/chart-tier.png" data-shot>
              <img src="assets/previews/chart-tier.webp" data-original-src="assets/case/chart-tier.png" alt="12,687 行激活记录：新用户 4,483 行、活跃老用户 4,454 行、轻度回流 2,686 行、重度回流 1,064 行" width="968" height="512" decoding="async" />
            </a>
            <figcaption><b>激活用户构成</b><span>点图放大 ↗</span></figcaption>
          </figure>
        </div>
      </section>

      <section class="case-node focus-panel is-live" aria-labelledby="redeem-skill">
        <header class="case-node-head">
          <span class="focus-kicker">02 / AI AGENT SKILL</span>
          <div>
            <h4 id="redeem-skill">我做了一个 Skill，让 Agent 先复算一遍</h4>
            <p>月度结算时，我总要做三件事：读当期规则、复算结算表、找出对不上的地方。我把规则文件、复算脚本和报告格式做进了一个 Skill。它先列差异，再附上明细，方便我查回原表。</p>
            <p>数据量大时，复算会慢，要等它跑完。遇到规则变动，我会先按新规则手动核对，必要时更新 Skill。它能先帮我过一遍表，最后怎么结算还是由人确认。单次复核从 <strong>5 小时</strong> 降到 <strong>2 小时</strong>，问题能定位到具体档位和达人。</p>
          </div>
        </header>
        <figure class="case-shot is-evidence">
          <a class="shot-frame" href="assets/case/skill-detail.jpg" data-shot>
            <img src="assets/case/skill-detail.jpg" alt="陈宇萱制作的月度结算审核 Skill 详情" width="942" height="299" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>我制作的月度结算审核 Skill</b><span>点图放大 ↗</span></figcaption>
        </figure>
      </section>

      <section class="case-node focus-panel is-version" aria-labelledby="redeem-delivery">
        <header class="case-node-head">
          <span class="focus-kicker">03 / 数据处理说明与 SOP</span>
          <div>
            <h4 id="redeem-delivery">同事接手时，先看哪张表、怎么往下查</h4>
            <p>我交付了 <strong>8 张工作表</strong>和 <strong>1 份复核 SOP</strong>。做月度复盘先看批次汇总；哪批数字不对，就按码回到原始明细。说明里写清每张表是干什么的、先看哪张、遇到疑似异常怎么抽查。换一批数据，接手的人也有一套顺序可以照着做。</p>
          </div>
        </header>
        <figure class="case-shot is-scroll is-short">
          <div class="shot-box">
            <div class="shot-frame" tabindex="0" role="region" aria-label="数据处理说明与 SOP 长图，可上下滚动">
              <img src="assets/case/koc-sop-public.jpg" alt="我写的五页礼包码数据处理说明与复核 SOP，按原顺序拼接" width="880" height="3632" loading="lazy" decoding="async" />
            </div>
            <span class="shot-hint">图内可上下滚动</span>
          </div>
          <figcaption>
            <b>我写的数据处理说明与复核 SOP</b><span>五页拼接 · 内部细则和姓名已遮挡</span>
            <a class="shot-open" href="assets/case/koc-sop-public.jpg" target="_blank" rel="noopener">查看整张长图 ↗</a>
          </figcaption>
        </figure>
      </section>

      <p class="case-detail-text case-related"><a href="#caseStarPlan" data-goto="caseStarPlan">相关案例：创作者招募文案和成稿 →</a></p>

      <a class="case-back" href="#dataWork" data-goto="dataWork">← 返回数据运营</a>
    
        </div>
        <aside class="case-side">
      <section class="proj-info tone-ember">
        <h4>项目信息</h4>
        <dl>
          <div><dt>项目类型</dt><dd>数据对账 / 结算审核</dd></div>
          <div><dt>我的角色</dt><dd>数据运营</dd></div>
          <div><dt>时间</dt><dd>2026.06 — 09</dd></div>
          <div><dt>平台</dt><dd>Excel / 飞书 / Python</dd></div>
          <div><dt>关键节点</dt><dd>五批礼包码 · 复核 SOP · AI 审核 Skill</dd></div>
        </dl>
        <p class="proj-core"><span>核心能力</span>口径定义、去重清洗、抽检复核、SOP 与 Agent 自动化。</p>
      </section>
        </aside>
      </div>
    `,
  },
  caseDataClean: {
    en: "LOCATION DATA",
    title: "商业选址数据清洗",
    html: `
      <div class="case-layout">
        <div class="case-main">
      <p class="case-detail-kicker">赢商网 · 商业选址数据运营实习 · 2026 年</p>
      <h3 class="case-detail-title">抓回来的数据对不上内部库，先查错在哪一边</h3>
      <p class="case-detail-lead">选址报告是要交给品牌客户的，数据一半靠公开渠道抓回来，一半是公司自己的商场库。两边对不上，报告就出不去。我的活是把两边对齐：先逐条核，再抽检，最后把这套判断写成后面接手的人照着就能做的东西。</p>
      <div class="case-stats">
        <span><b>6.8w+</b>条原始数据</span>
        <span><b>4,200+</b>条重复剔除</span>
        <span><b>95%</b>有效保留率</span>
        <span><b>7h→4.9h</b>单批处理时长</span>
      </div>

      <ol class="case-flow is-row" aria-label="数据清洗链路">
        <li>
          <span class="flow-no" aria-hidden="true">01</span>
          <b>抓取</b>
          <p>公开渠道拿地理、人口、消费三类原始数据。</p>
        </li>
        <li>
          <span class="flow-no" aria-hidden="true">02</span>
          <b>匹配核查</b>
          <p>按项目编号和省市区分组，差异行逐条看是抓错还是库旧。</p>
        </li>
        <li>
          <span class="flow-no" aria-hidden="true">03</span>
          <b>抽检复核</b>
          <p>每批 12%、不少于 200 条，差错率压在 0.8% 以内。</p>
        </li>
        <li>
          <span class="flow-no" aria-hidden="true">04</span>
          <b>去重补缺</b>
          <p>重复项剔除，能补的缺失字段补回，冲突值单独标出。</p>
        </li>
        <li>
          <span class="flow-no" aria-hidden="true">05</span>
          <b>交付与 SOP</b>
          <p>字段口径写进描述列，整条流程写成后面照着做的 SOP。</p>
        </li>
      </ol>

      <section class="case-node focus-panel is-version" aria-labelledby="clean-check">
        <header class="case-node-head">
          <span class="focus-kicker">01 / 逐条核查</span>
          <div>
            <h4 id="clean-check">名字写法不一致、区号错位，都会掉成 #N/A</h4>
            <p>匹配表一行一个门店。一边是内部库的项目编号、区划和楼层，一边是抓回来的商场名和品牌，中间几列专门算差异。名字写法不一样、区号对不上、楼层空着，差异列就掉成 <strong>#N/A</strong> 或 <strong>#VALUE!</strong>。我先按项目编号和省市区分组，把差异行挑出来，再一行一行看：是抓错了，还是库里本来就是旧的。</p>
            <p>挑完不算完。每批按 <strong>12%</strong> 抽检、不少于 <strong>200 条</strong>，差错率压在 <strong>0.8%</strong> 以内；同一类错误在一批里出现两次以上，就回到全量按同一规则再捋一遍，而不是逐条改到不出错为止。实习期经手地理、人口、消费三类原始数据 <strong>6.8 万余条</strong>，去重 <strong>4,200 余条</strong>，把能补的缺失字段补回 <strong>1.1 万余处</strong>，剔掉冲突和无效异常 <strong>2,200 余条</strong>。</p>
          </div>
        </header>
        <figure class="case-shot" style="max-width: 720px;">
          <a class="shot-frame" href="assets/case/winshang-check.jpg" data-shot>
            <img src="assets/case/winshang-check.jpg" data-original-src="assets/case/winshang-check.jpg" alt="爬虫抓取结果与公司内部商场库的逐行匹配核查表，差异列标出 #N/A 与 #VALUE!" width="1022" height="790" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>门店匹配核查表</b><span>品牌与门店名已隐去 · 点图放大 ↗</span></figcaption>
        </figure>
      </section>

      <section class="case-node focus-panel is-live" aria-labelledby="clean-sample">
        <header class="case-node-head">
          <span class="focus-kicker">02 / 交付口径</span>
          <div>
            <h4 id="clean-sample">客户拿到表就要做判断，所以每个字段都写清怎么算</h4>
            <p>客户看这张表，是要决定这个商圈值不值得进、进哪个楼层。所以样例表按商场一列一列给数：商圈类型、工作日和节假日的客流、3 公里内上班和住在这儿的人口、地铁站和停车位、各业态开了多少家店。每个字段怎么算，都写在描述列里，客户问到不用再解释第二遍。</p>
            <p>拿不到的数我宁愿空着，也不填 0。这张表后面要进客户自己的选址模型，一个假的 0 会把整列判断带偏。</p>
          </div>
        </header>
        <figure class="case-shot" style="max-width: 720px;">
          <a class="shot-frame" href="assets/case/winshang-sample.jpg" data-shot>
            <img src="assets/case/winshang-sample.jpg" data-original-src="assets/case/winshang-sample.jpg" alt="给品牌客户的数据测试样例：商圈类型、客流、人口、地铁与停车位、业态店铺数逐列给数" width="1180" height="451" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>客户数据测试样例</b><span>商场与品牌清单已遮挡 · 点图放大 ↗</span></figcaption>
        </figure>
      </section>

      <section class="case-node focus-panel is-version" aria-labelledby="clean-sop">
        <header class="case-node-head">
          <span class="focus-kicker">03 / 沉淀 SOP</span>
          <div>
            <h4 id="clean-sop">同样的问题一个月遇上十几次，就写成流程</h4>
            <p>重复的按主键去；写法不同、编码对不上的疑似重复只标记，交人工确认，不自动合并。缺失按比例分三档：不到 <strong>5%</strong> 补全并留痕，<strong>5% 到 30%</strong> 回溯原始来源，超过三成不进报告、退回上游重报。异常值先用 IQR 和 Z 分数筛一遍，再对着业务规则判断，最后按留、改、剔三分法处置，剔掉的另存台账，能查回原值。</p>
            <p>交付固定六件：数据集、字段说明书、清洗日志、质量报告、异常台账、脚本周。验收基线也写死：保留率 <strong>≥95%</strong>、缺失率 <strong>≤3%</strong>、重复率 0、单位口径一致 <strong>100%</strong>、抽检差错率 <strong>≤0.8%</strong>、准时交付 <strong>100%</strong>。单批次处理从 <strong>7 小时</strong> 压到 <strong>4.9 小时</strong>，新人上手周期少了约 <strong>30%</strong>。</p>
            <p>也把这些毛病的源头指回去：区号错位、单位混用、项目名和项目编号对不上。反馈之后，同类脏数据占比少了约 <strong>17%</strong>。</p>
          </div>
        </header>
        <figure class="case-shot is-scroll" style="max-width: 800px;">
          <div class="shot-box">
            <div class="shot-frame" tabindex="0" role="region" aria-label="数据清洗作业规范节选长图，可上下滚动">
              <img src="assets/case/sop-excerpt.jpg" data-original-src="assets/case/sop-excerpt.jpg" alt="数据清洗作业规范节选：质量验收基线、抽样复核规则、三类问题处置线、应用效果" width="1000" height="1329" loading="lazy" decoding="async" />
            </div>
            <span class="shot-hint">图内可上下滚动</span>
          </div>
          <figcaption>
            <b>数据清洗作业规范（节选）</b><span>质量基线 · 抽样复核 · 处置规则 · 应用效果</span>
            <a class="shot-open" href="assets/case/sop-excerpt.jpg" target="_blank" rel="noopener">查看整张长图 ↗</a>
          </figcaption>
        </figure>
      </section>

      <section class="case-node focus-panel is-live" aria-labelledby="clean-category">
        <header class="case-node-head">
          <span class="focus-kicker">04 / 品类研究</span>
          <div>
            <h4 id="clean-category">框架定下来，不同人写出来的报告才对得上</h4>
            <p>品类研究我先把框架拉出来：场所端看商圈和客流，品类端看业态结构和开关店，品牌端看开店清单和档次分布，每个维度后面跟一条取数规则。后面接新品类，按这张表往下拆，谁写都能落在同一套口径上。</p>
          </div>
        </header>
        <figure class="case-shot" style="max-width: 560px;">
          <a class="shot-frame" href="assets/case/winshang-category.jpg" data-shot>
            <img src="assets/case/winshang-category.jpg" data-original-src="assets/case/winshang-category.jpg" alt="品类研究经验梳理节选：场所端、品类端、品牌端的报告框架与数据提取规则" width="1148" height="1396" loading="lazy" decoding="async" />
          </a>
          <figcaption><b>品类研究框架（节选）</b><span>点图放大 ↗</span></figcaption>
        </figure>
      </section>

      <p class="case-detail-text case-related"><a href="#caseCodeData" data-goto="caseCodeData">相关案例：礼包码对账与结算审核 →</a></p>

      <a class="case-back" href="#dataWork" data-goto="dataWork">← 返回数据运营</a>
    
        </div>
        <aside class="case-side">
      <section class="proj-info tone-ember">
        <h4>项目信息</h4>
        <dl>
          <div><dt>项目类型</dt><dd>数据清洗 / 匹配核查</dd></div>
          <div><dt>我的角色</dt><dd>数据运营</dd></div>
          <div><dt>时间</dt><dd>2026.07 — 09</dd></div>
          <div><dt>平台</dt><dd>Excel / 飞书 / Python</dd></div>
          <div><dt>关键节点</dt><dd>6.8w+ 条 · 抽检 95% · 清洗 SOP</dd></div>
        </dl>
        <p class="proj-core"><span>核心能力</span>匹配核查、缺失值分级、异常值处置、SOP 编写。</p>
      </section>
        </aside>
      </div>
    `,
  },
  skill: {
    en: "SKILL TREE",
    title: "技能树",
    html: `
      <div class="skill-grid">
        <section class="skill-card tone-blue">
          <header class="skill-head"><h3>内容 × AI</h3><em>CONTENT × AI</em></header>
          <p class="skill-text">长期用 AI 做内容：<strong>ChatGPT、Claude、Gemini、Grok、Kimi、豆包、即梦</strong>（生图 / 生视频）。选题、脚本、素材生产到抖音 / B 站 / 小红书分发能自己走完。</p>
        </section>

        <section class="skill-card tone-rose" data-track-only="game">
          <header class="skill-head"><h3>3D 与画面</h3><em>3D &amp; VISUAL</em></header>
          <p class="skill-text"><strong>Blender</strong> 建模渲染、<strong>Godot 4</strong> 搭可玩 Demo、<strong>Tripo / Meshy</strong> 图生 3D、剪映剪辑。做过暗黑童话风 3D 微恐 Demo 和游戏风格舞蹈视频。</p>
        </section>

        <section class="skill-card tone-ember">
          <header class="skill-head"><h3>营销 × 数据</h3><em>MARKETING × DATA</em></header>
          <p class="skill-text">内容营销和数据运营两条线都跑过：<strong>CPM 口径、投放复盘、台账与抽检复核、SOP 模板</strong>；工具是 Excel、Python、MATLAB。</p>
        </section>

        <section class="skill-card tone-violet">
          <header class="skill-head"><h3>达人合作</h3><em>KOL &amp; KOC</em></header>
          <p class="skill-text"><strong>建联谈判、brief 撰写、内容三审、评论区发码、CPM 结算</strong>；参与 KOC 活动框架和激励机制调整，能压价也能把内容质量顶住。</p>
        </section>
      </div>

      <section class="skill-flow">
        <header class="resume-sec-head"><h3>AI 内容工作流</h3><em>WORKFLOW</em></header>
        <ol class="flow-steps">
          <li><b>选题</b><em>热点 · 竞品</em></li>
          <li><b>脚本</b><em>分镜 · 口播</em></li>
          <li><b>素材</b><em>即梦 生图 / 视频</em></li>
          <li><b>剪辑</b><em>剪映 · 包装</em></li>
          <li><b>发布</b><em>抖音 / B站 / 小红书</em></li>
          <li><b>复盘</b><em>完播 / CPM</em></li>
        </ol>
        <p class="flow-note" data-track-only="game">同一套流程跑过官号日常、资料片预热、达人二创脚本，也用来给 KOC 出参考片。</p>
        <p class="flow-note" data-track-only="marketing">同一套流程跑过官号日常、内容预热、达人二创脚本，也用来给 KOC 出参考片。</p>
      </section>

      <p class="skill-cert"><span>证书</span>CET-6（524） · 计算机二级</p>
    `,
  },

  contact: {
    en: "CONTACT",
    title: "组队邀请",
    html: `
      <div class="contact-panel">
        <a class="contact-row contact-email" href="mailto:2825641638@qq.com"><span>EMAIL / 邮箱</span><span>2825641638@qq.com</span></a>
        <a class="contact-row" href="tel:19066712893"><span>PHONE / 电话</span><span>19066712893</span></a>
      </div>
      <div class="contact-row"><span>LOCATION / 城市</span><span>广州</span></div>
      <div class="tags" style="margin-top:24px;">
        <span class="tag" data-track-only="game">抖音 · cosplay</span>
        <span class="tag" data-track-only="marketing">抖音 · 内容创作</span>
        <span class="tag">B 站</span>
        <span class="tag">小红书</span>
      </div>
    `,
  },
};

/* ============ 启动画面 ============ */
const boot = document.getElementById("boot");
const bootFill = document.getElementById("bootFill");
const bootPct = document.getElementById("bootPct");
const app = document.getElementById("app");
const pageParams = new URLSearchParams(location.search);
const dockLayout = pageParams.get("layout") !== "classic";
const initial = location.hash.slice(1);
const hasInitialView = Object.hasOwn(DATA, initial);
app.classList.toggle("dock-layout", dockLayout);

const skipBoot = pageParams.has("noboot");
function startBoot() {
  function revealApp() {
    boot.classList.add("done");
    app.classList.add("show");
    if (!hasInitialView && pet.classList.contains("is-docked")
        && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      petBody.classList.add("arrive");
    }
  }

  if (skipBoot) {
    revealApp();
    return;
  }

  let pct = 0;
  const timer = setInterval(() => {
    pct = Math.min(100, pct + Math.random() * 14 + 4);
    bootFill.style.width = pct + "%";
    bootPct.textContent = Math.floor(pct);
    if (pct === 100) {
      clearInterval(timer);
      setTimeout(revealApp, 280);
    }
  }, 90);
}

/* ============ 卡片数字动画 ============ */
function runCounters() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = +el.dataset.count;
    const dur = 1200;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ============ 菜单交互 ============ */
const allItems = [...document.querySelectorAll(".menu-item")];
const items = allItems.filter((el) => !(TRACK === "marketing" && el.dataset.trackOnly === "game"));
items.forEach((el, i) => {
  const num = el.querySelector(".num");
  if (num) num.textContent = String(i + 1).padStart(2, "0");
});
const view = document.getElementById("view");
const viewEn = document.getElementById("viewEn");
const viewTitle = document.getElementById("viewTitle");
const viewBody = document.getElementById("viewBody");
const viewIdx = document.getElementById("viewIdx");
const viewScroll = document.querySelector(".view-scroll");
const viewUp = document.getElementById("viewUp");

const VIEW_PARENTS = {
  officialContent: "works",
  creatorWork: "works",
  dataWork: "works",
  caseRoseGarden: "works",
  officialDaily: "officialContent",
  caseContent: "officialContent",
  caseDouble11: "officialContent",
  caseAnniversary: "officialContent",
  caseStarPlan: "creatorWork",
  caseKocKol: "creatorWork",
  casePersonalAccount: "creatorWork",
  caseCodeData: "dataWork",
  caseDataClean: "dataWork",
};
const VIEW_PARENT_LABEL = {
  works: "返回作品",
  officialContent: "返回官方内容",
  creatorWork: "返回达人合作",
  dataWork: "返回数据运营",

};
let active = 0;
let renderedView;

function setActive(i) {
  items.forEach((el, k) => el.classList.toggle("active", k === i));
  active = i;
}

items.forEach((el, i) => {
  el.addEventListener("mouseenter", () => setActive(i));
  el.addEventListener("click", () => {
    setActive(i);
    openView(el.dataset.view, i);
  });
});

function openView(key, index) {
  const d = DATA[key];
  if (!d) return;
  if (TRACK === "marketing" && (key === "games" || key === "caseRoseGarden")) return;
  if (index === undefined) {
    index = items.findIndex((el) => el.dataset.view === key);
  }
  viewEn.textContent = d.en;
  viewTitle.textContent = d.title;
  const isCase = key.startsWith("case");
  const isWorkCategory = Boolean(d.caseNumber);
  viewIdx.textContent = index >= 0
    ? String(index + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0")
    : isWorkCategory ? "CASE " + d.caseNumber : "WORKS";
  view.classList.toggle("wide", key === "profile" || key === "works" || key === "skill" || isWorkCategory || isCase);
  view.classList.toggle("case-view", isCase);
  view.classList.toggle("work-category-view", isWorkCategory || key === "officialDaily");
  view.classList.add("open");
  if (renderedView !== key || viewBody.querySelector("img[data-load-failed]")) {
    viewBody.innerHTML = d.html;
    renderedView = key;
  }
  viewScroll.scrollTop = 0;
  document.title = d.title + " · 陈宇萱";
  if (location.hash.slice(1) !== key) history.pushState(null, "", "#" + key);
  const parentKey = VIEW_PARENTS[key];
  viewUp.hidden = !parentKey;
  viewUp.dataset.up = parentKey || "";
  if (parentKey) {
    viewUp.textContent = "← " + (VIEW_PARENT_LABEL[parentKey] || "返回上一级");
  }
  setPetContext(key);
}
viewUp.addEventListener("click", () => {
  const parentKey = viewUp.dataset.up;
  if (parentKey && DATA[parentKey]) openView(parentKey);
});

function closeView() {
  view.classList.remove("open");
  document.title = "陈宇萱 · PLAYER FILE";
  history.replaceState(null, "", location.pathname + location.search);
  setPetContext("home");
}
document.getElementById("viewClose").addEventListener("click", closeView);
viewBody.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  const originalSrc = image.dataset.originalSrc;
  if (!originalSrc) {
    image.dataset.loadFailed = "true";
    return;
  }
  delete image.dataset.originalSrc;
  image.src = originalSrc;
}, true);

/* 图片点击放大 */
const lightbox = document.getElementById("lightbox");
const lightboxStatus = document.getElementById("lightboxStatus");
let lightboxImg = document.getElementById("lightboxImg");
let lightboxRequest;

function setLightboxStatus(text) {
  lightboxStatus.textContent = text;
  lightboxStatus.hidden = !text;
}

function openLightbox(src, thumbnail) {
  const image = new Image();
  image.id = "lightboxImg";
  image.alt = thumbnail?.alt || "";
  image.decoding = "async";
  lightboxRequest = image;

  const preview = thumbnail?.complete && thumbnail.naturalWidth > 0
    && thumbnail.currentSrc !== src ? thumbnail.currentSrc : "";
  if (preview) {
    lightboxImg.alt = image.alt;
    lightboxImg.src = preview;
  } else {
    lightboxImg.replaceWith(image);
    lightboxImg = image;
  }

  setLightboxStatus("正在加载原图…");
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  image.addEventListener("load", () => {
    if (lightboxRequest !== image) return;
    if (lightboxImg !== image) {
      lightboxImg.replaceWith(image);
      lightboxImg = image;
    }
    setLightboxStatus("");
  }, { once: true });
  image.addEventListener("error", () => {
    if (lightboxRequest !== image) return;
    setLightboxStatus(preview ? "原图暂未加载，当前显示预览。" : "图片加载失败，可以关闭后再试。");
  }, { once: true });
  image.src = src;
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  setLightboxStatus("");
  if (lightboxRequest && lightboxRequest !== lightboxImg) lightboxRequest.removeAttribute("src");
  lightboxRequest = null;
  lightboxImg.removeAttribute("src");
}
lightbox.addEventListener("click", (event) => {
  if (event.target !== lightboxImg) closeLightbox();
});
viewBody.addEventListener("keydown", (event) => {
  const entry = event.target.closest('a[role="button"][data-goto]');
  if (entry && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    entry.click();
  }
});
viewBody.addEventListener("click", (e) => {
  const newsItem = e.target.closest(".news-item");
  if (newsItem) {
    const root = newsItem.closest(".news-switch");
    const idx = newsItem.dataset.news;
    root.querySelectorAll(".news-item").forEach((b) => {
      const on = b === newsItem;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    root.querySelectorAll(".news-slide").forEach((sl) => {
      sl.classList.toggle("is-active", sl.dataset.news === idx);
    });
    const t = root.querySelector(".news-title");
    if (t) t.textContent = newsItem.dataset.title;
    const o = root.querySelector(".news-open");
    if (o) o.href = newsItem.dataset.href;
    const f = root.querySelector(".news-frame");
    if (f) f.scrollTop = 0;
    return;
  }
  const go = e.target.closest("[data-goto]");
  if (go) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openView(go.dataset.goto);
    viewTitle.focus({ preventScroll: true });
    return;
  }
  const link = e.target.closest("a[data-shot]");
  if (!link) return;
  e.preventDefault();
  openLightbox(link.href, link.querySelector("img"));
});

/* 键盘 */
window.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("open")) {
    if (e.key === "Escape") closeLightbox();
    return;
  }
  if (view.classList.contains("open")) {
    if (e.key === "Escape") closeView();
    return;
  }
  if (e.key === "ArrowDown") {
    e.preventDefault();
    setActive((active + 1) % items.length);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    setActive((active - 1 + items.length) % items.length);
  } else if (e.key === "Enter" && !e.target.closest?.("a[href], button")) {
    openView(items[active].dataset.view, active);
  }
});

setActive(0);

/* 主题切换 */
const themeToggle = document.getElementById("themeToggle");
const rootEl = document.documentElement;
function updateThemeToggle() {
  const isLight = rootEl.dataset.theme === "light";
  themeToggle.textContent = isLight ? "◑ 暗色" : "◐ 亮色";
  themeToggle.setAttribute("aria-label", isLight ? "切换到暗色主题" : "切换到亮色主题");
}
updateThemeToggle();
themeToggle.addEventListener("click", () => {
  const theme = rootEl.dataset.theme === "light" ? "dark" : "light";
  rootEl.dataset.theme = theme;
  updateThemeToggle();
  try { localStorage.setItem("portfolio-theme", theme); } catch (e) {}
});

/* ============ 桌宠向导 ============ */
const pet = document.getElementById("pet");
const petBubble = document.getElementById("petBubble");
const petText = document.getElementById("petText");
const petBody = document.getElementById("petBody");
const petDock = document.getElementById("petDock");

const PET_LINES = {
  home: [
    "拖我拖我，我自己会蹦跶，跑不掉的。",
    "↑↓ 挑菜单，ENTER 钻进去，ESC 又溜回来。",
    "这儿叫 PLAYER FILE，听着像存档，其实是人家简历啦。",
    "右上角太阳月亮，天暗了记得给我换一下。",
    "先翻哪儿呀？我赌你一头扎进游戏经历。",
  ],
  profile: [
    "左边是我，右边还是我，就是收拾得端正了点。",
    "广工，金融工程，别再问啦。",
    "简历比这页细，想要邮件喊我嘛。",
    "看完往下滑，好戏在后头呢。",
  ],
  games: [
    "七个品类，从 ARPG 一路躺到底，全是真的。",
    "时长写少了不信，写多了又嫌我吹，难伺候。",
    "截图点一下能放大，字真的看得清。",
    "我的世界三千小时，那段时间脑子确实有点包。",
  ],
  quest: [
    "两段实习，一段用户增长营销，一段跟数据打交道。",
    "网易那段管直播预热和赛事吆喝，战果都躺卡片里了。",
    "再往下是项目，点进去有完整案例。",
    "时间倒着排，最顶上离现在最近。",
  ],
  works: [
    "按本事分堆，堆底下都是真干过的活。",
    "三个老案例加一个自己做的小游戏，随便点。",
    "左边内容，中间达人，右边数据，我尽量摆明白了。",
    "第四块那个小游戏图超多，手指备好。",
    "看晕了往回滚呗，没人拦着你。",
  ],
  officialContent: [
    "左边图文，右边直播，两种闹腾法。",
    "万国和双十一都能点，物料真发出去过的。",
    "长图在框里就能滑，别另开窗口。",
    "赶时间就啃每块第一行，速通版。",
  ],
  officialDaily: [
    "官网、公众号、抖音，一天喂三顿。",
    "这块活多件小，几张图就叨叨完了。",
    "官网讲版本，公众号讲活动，抖音讲热闹。",
    "新闻稿两天压到六小时，咋压的写这节了。",
  ],
  creatorWork: [
    "左边应付达人，右边折腾自己小号。",
    "我写的稿跟设计做的图摆一块儿，你挑刺吧。",
    "同一件事两版，差别还挺明显。",
  ],
  dataWork: [
    "礼包码这页，复核说明和 Agent Skill 都在。",
    "核销最怕重复发、发错人，所以每步都留了记录。",
  ],
  caseRoseGarden: [
    "这页是我自己做的小游戏，图多到怕你嫌烦。",
    "大纲先写，白模后搭，顺序别弄反。",
    "中间那棵坏掉的树是导包翻车，我舍不得铲。",
    "最后有 68 秒实机视频，带声，BGM 我配的。",
    "赶时间就直接滚到最后一节看结果。",
  ],
  caseContent: [
    "两条线，资料片和赛事，我闭着眼都背得出。",
    "首曝框架和长图都能滑，慢慢瞅。",
    "再往下是赛程文案和总决赛物料。",
    "按 01、02 顺序看，不然容易看乱。",
    "图里都是真发出去的，没摆拍。",
  ],
  caseDouble11: [
    "手游预热稿我写的，点开能看长图。",
    "这页短，材料集中，两分钟啃完。",
    "稿子改了好几轮，最后那版才放出去。",
  ],
  caseAnniversary: [
    "长图文草稿和成品都能在框里往下滑。",
    "积木活动需求、落地测试表、双端官网换肤、召回短信都躺这页了。",
    "外链卡片点进去就是正式活动页。",
  ],
  caseStarPlan: [
    "左边我写的招募稿，右边设计做的成图。",
    "对着看，就知道哪句被画成了重点。",
  ],
  caseKocKol: [
    "报价和快递单号都糊掉啦，别扒别扒。",
    "从选人到算 CPM，五步一条线溜达完。",
    "表里最贵的两条反倒不保量，这事挺逗。",
  ],
  casePersonalAccount: [
    "自己小号，脚本、截图、数据都在这儿。",
    "最上面那张明日香能放大，别问我为啥放她。",
    "粉不多，但每条都是自己搓的。",
  ],
  caseDataClean: [
    "六万八千条，一条一条核对，眼睛差点报废。",
    "抽 12%，差错率压 0.8% 以内，不是嘴炮。",
    "SOP 写明白，换人接手不用我复读。",
    "这页看表格就够，文字算配菜。",
  ],
  caseCodeData: [
    "先看数，小图点开能放大。",
    "代码看不懂没事，瞅结论就行。",
  ],
  skill: [
    "内容、数据、达人、赛事，四块加一堆工具。",
    "左边菜单随时换页，别在这儿发呆。",
    "数据那些不是课堂教的，是活儿逼出来的。",
    "工具在最后一行，会就是会，不会就是不会。",
  ],
  contact: [
    "想唠就发邮件，回得挺快的。",
    "电话、邮箱、城市都在这儿，简历也能直接拿。",
    "约时间提前一天说，我好安排嘛。",
    "逛到这儿啦，谢谢你，真的真的。",
  ],
};

const PET_LINES_MARKETING = {
  home: [
    "拖我拖我，我自己会蹦跶，跑不掉的。",
    "↑↓ 挑菜单，ENTER 钻进去，ESC 又溜回来。",
    "这儿是作品集，简历的详细版啦。",
    "右上角太阳月亮，天暗了记得换一下。",
    "先翻哪儿呀？我赌你先冲作品。",
  ],
  profile: [
    "左边是我，右边还是我，就是收拾端正了点。",
    "广工，金融工程，主修偏数据。",
    "简历比这页细，想要邮件喊我嘛。",
    "看完往下滑，作品在后头呢。",
  ],
  games: [
    "这页不在通用版里。",
  ],
  quest: [
    "两段实习，一段用户增长营销，一段跟数据打交道。",
    "网易那段管内容传播和直播，成果都躺卡片里了。",
    "再往下是项目，点进去有完整案例。",
    "时间倒着排，最顶上离现在最近。",
  ],
  works: [
    "按本事分堆，堆底下都是真干过的活。",
    "内容、达人、数据三块，随便点。",
    "左边内容，中间达人，右边数据，我尽量摆明白了。",
    "看晕了往回滚呗，没人拦着你。",
  ],
  officialContent: [
    "左边图文，右边直播，两种闹腾法。",
    "两个项目都能点，物料真发出去过的。",
    "长图在框里就能滑，别另开窗口。",
    "赶时间就啃每块第一行，速通版。",
  ],
  officialDaily: [
    "官网、公众号、抖音，一天喂三顿。",
    "这块活多件小，几张图就叨叨完了。",
    "官网讲更新，公众号讲活动，抖音讲热闹。",
    "新闻稿两天压到六小时，咋压的写这节了。",
  ],
  creatorWork: [
    "左边应付达人，右边折腾自己小号。",
    "我写的稿跟设计做的图摆一块儿，你挑刺吧。",
    "同一件事两版，差别还挺明显。",
  ],
  dataWork: [
    "这页是数据复核，说明和 Agent Skill 都在。",
    "对账最怕重复和错发，所以每步都留了记录。",
  ],
  caseContent: [
    "两条线，内容更新和线下活动，我闭眼都背得出。",
    "框架和长图都能滑，慢慢瞅。",
    "再往下是活动文案和现场物料。",
    "按 01、02 顺序看，不然容易看乱。",
    "图里都是真发出去的，没摆拍。",
  ],
  caseDouble11: [
    "直播预热稿我写的，点开能看长图。",
    "这页短，材料集中，两分钟啃完。",
    "稿子改了好几轮，最后那版才放出去。",
  ],
  caseAnniversary: [
    "长图文草稿和成品都能在框里往下滑。",
    "活动需求、落地测试表、官网换肤、召回短信都躺这页了。",
    "外链卡片点进去就是正式活动页。",
  ],
  caseStarPlan: [
    "左边我写的招募稿，右边设计做的成图。",
    "对着看，就知道哪句被画成了重点。",
  ],
  caseKocKol: [
    "报价和快递单号都糊掉啦，别扒别扒。",
    "从选人到算 CPM，五步一条线溜达完。",
    "表里最贵的两条反倒不保量，这事挺逗。",
  ],
  casePersonalAccount: [
    "自己小号，脚本、截图、数据都在这儿。",
    "最上面那张主图能放大，造型我自己搓的。",
    "粉不多，但每条都是自己搓的。",
  ],
  caseDataClean: [
    "六万八千条，一条一条核对，眼睛差点报废。",
    "抽 12%，差错率压 0.8% 以内，不是嘴炮。",
    "SOP 写明白，换人接手不用我复读。",
    "这页看表格就够，文字算配菜。",
  ],
  caseCodeData: [
    "先看数，小图点开能放大。",
    "代码看不懂没事，瞅结论就行。",
  ],
  skill: [
    "内容、数据、达人，三块加一堆工具。",
    "左边菜单随时换页，别在这儿发呆。",
    "数据那些不是课堂教的，是活儿逼出来的。",
    "工具在最后一行，会就是会，不会就是不会。",
  ],
  contact: [
    "想唠就发邮件，回得挺快的。",
    "电话、邮箱、城市都在这儿，简历也能直接拿。",
    "约时间提前一天说，我好安排嘛。",
    "逛到这儿啦，谢谢你，真的真的。",
  ],
};
const LINES = TRACK === "marketing" ? PET_LINES_MARKETING : PET_LINES;

const PET_CLICKS = [
  "别戳别戳，我在营业。",
  "在呢在呢。",
  "再点我要开始背简历了。",
  "手劲儿挺大呀。",
  "你是来找项目的吧？",
  "我也就这点本事啦。",
  "点我也掉不出第六个案例。",
  "歇会歇会，我又不会跑。",
  "有事说事，别老戳我嘛。",
  "这页我闭着眼都能背。",
];

let petCtx = "home";
let petIdx = 0;
let petClickIdx = 0;
let petPosition;
let petDrag;
let petDragged = false;

function petSay(text) {
  if (!petText || !petBubble) return;
  petText.textContent = text;
  petBubble.classList.add("show");
  clearTimeout(petSay._timer);
  petSay._timer = setTimeout(() => petBubble.classList.remove("show"), 8000);
}

function setPetContext(key) {
  if (!LINES[key]) key = "home";
  petCtx = key;
  syncPetDock();
  if (dockLayout && !view.classList.contains("open")) {
    petIdx = -1;
    petBubble.classList.remove("show");
    return;
  }
  petIdx = 0;
  petSay(LINES[key][0]);
}

function syncPetDock() {
  const docked = dockLayout && !petPosition && !view.classList.contains("open");
  pet.classList.toggle("is-docked", docked);
  if (!docked) {
    pet.classList.remove("dock-offscreen");
    petBody.classList.remove("arrive");
    return;
  }
  const { left, top, width, height } = petDock.getBoundingClientRect();
  const centerY = top + height / 2;
  const halfHeight = pet.offsetHeight / 2;
  pet.style.setProperty("--dock-x", `${left + width / 2}px`);
  pet.style.setProperty("--dock-y", `${centerY}px`);
  pet.classList.toggle("dock-offscreen", centerY - halfHeight < 0 || centerY + halfHeight > rootEl.clientHeight);
}

function movePet(left, top) {
  const width = pet.offsetWidth;
  const height = pet.offsetHeight;
  const viewportWidth = rootEl.clientWidth;
  const viewportHeight = rootEl.clientHeight;
  const x = Math.max(10, Math.min(left, viewportWidth - width - 10));
  const y = Math.max(22, Math.min(top, viewportHeight - height - 10));

  petPosition = { x, y };
  pet.style.left = `${x}px`;
  pet.style.top = `${y}px`;
  pet.classList.remove("is-docked", "dock-offscreen");
  pet.classList.add("is-positioned");
  pet.classList.toggle("bubble-right", x + width / 2 < viewportWidth / 2);
  pet.classList.toggle("bubble-below", y < viewportHeight / 2);
}

if (petBody) {
  petBody.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.isPrimary || petDrag) return;
    petBody.classList.remove("arrive");
    const { left, top } = pet.getBoundingClientRect();
    petDragged = false;
    petDrag = { id: e.pointerId, left, top, startX: e.clientX, startY: e.clientY };
    petBody.setPointerCapture(e.pointerId);
  });

  petBody.addEventListener("pointermove", (e) => {
    if (petDrag?.id !== e.pointerId) return;
    const dx = e.clientX - petDrag.startX;
    const dy = e.clientY - petDrag.startY;
    if (!petDragged && Math.hypot(dx, dy) < 6) return;
    if (!petDragged) {
      petDragged = true;
      pet.classList.add("is-dragging");
      petBody.classList.remove("jump");
    }
    movePet(petDrag.left + dx, petDrag.top + dy);
  });

  function finishPetDrag(e) {
    if (petDrag?.id !== e.pointerId) return;
    petDrag = null;
    pet.classList.remove("is-dragging");
  }
  petBody.addEventListener("pointerup", finishPetDrag);
  petBody.addEventListener("pointercancel", finishPetDrag);
  petBody.addEventListener("lostpointercapture", finishPetDrag);
  window.addEventListener("resize", () => {
    if (petPosition) movePet(petPosition.x, petPosition.y);
    else syncPetDock();
  });
  if (dockLayout) app.addEventListener("scroll", syncPetDock, { passive: true });

  petBody.addEventListener("animationend", (e) => {
    if (e.animationName === "petArrive") petBody.classList.remove("arrive");
    if (e.animationName === "petJump") petBody.classList.remove("jump");
  });
  petBody.addEventListener("click", (e) => {
    if (petDragged && e.detail > 0) return;
    petBody.classList.remove("arrive", "jump");
    void petBody.offsetWidth;
    petBody.classList.add("jump");
    const lines = LINES[petCtx] || LINES.home;
    petIdx = (petIdx + 1) % lines.length;
    const text = petIdx !== 0 && Math.random() < 0.3
      ? PET_CLICKS[petClickIdx++ % PET_CLICKS.length]
      : lines[petIdx];
    petSay(text);
  });
}

if (dockLayout) setPetContext("home");
else {
  setTimeout(() => {
    if (!view.classList.contains("open")) setPetContext("home");
  }, skipBoot ? 600 : 2600);
}

/* 支持 #profile / #quest 等直达链接 */
function openLinkedView() {
  const key = location.hash.slice(1);
  if (Object.hasOwn(DATA, key)) openView(key);
  else if (!key && view.classList.contains("open")) closeView();
}

window.addEventListener("hashchange", openLinkedView);
if (hasInitialView) {
  if (skipBoot) openLinkedView();
  else setTimeout(openLinkedView, 900);
}

startBoot();
/* 作品集里的实机视频：默认音量降到一半，别一进来就吵 */
document.addEventListener("play", (e) => {
  const v = e.target;
  if (v && v.tagName === "VIDEO" && !v.dataset.volSet) {
    v.volume = 0.45;
    v.dataset.volSet = "1";
  }
}, true);

/* 案例页：信息卡贴正文右侧，正文宽度不变 */
(function () {
  const view = document.getElementById("view");
  if (!view) return;

  function mark() {
    const has = !!view.querySelector(".case-layout");
    view.classList.toggle("case-side-view", has);
  }

  new MutationObserver(mark).observe(view, { childList: true, subtree: true });
  window.addEventListener("resize", mark);
  window.addEventListener("load", mark);
  mark();
})();



