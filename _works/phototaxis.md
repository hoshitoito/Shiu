---
key: phototaxis
title: Phototaxis
category: long
genre: inzm
note: 無印、半染松と青春(完)
default_name: 凪木
order: 3
bg_image: https://s3-ap-northeast-1.amazonaws.com/fpplus-material/f/b/e/fbee004cd9460aebd7859cb10d861bde78b3d47a-91626/1692014308/design.jpg
custom_css: |-
  /* フォントの読み込み */
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@200;600&display=swap');

  /* 全体設定 */
  *{
  font-family: 'Noto Serif JP', serif;
  color: #262626;
  font-size: 13px;
  font-weight: 200;
  letter-spacing: 0.1em;
  line-height: 2.2em;
  box-sizing: border-box;
  padding: 0;
  margin: 0;
  list-style-type: none;
  text-decoration:none;
  }

  body:before{
  background: url(__BG_IMAGE__) no-repeat center top;
  background-size: cover;
  content: "";
  display: block;
  position: fixed;
  top: 0;
  left: 0;
  z-index: -99;
  width: 100%;
  height: 100vh;
  }

  body{
  width: 100vw;
  overflow-x: hidden;
  }

  .wrap{
  max-width: 800px;
  min-height: 100vh;
  position: relative;
  padding: 40px 0 0;
  overflow: hidden;
  margin: 50px auto 30px;
  }

  /* リンク文字 */
  a{
  color: rgba(38,38,38,0.6);
  transition: 0.2s;
  border-bottom: 1px solid rgba(38,38,38,0.6);
  }

  a:hover{
  filter: blur(1px);
  border-bottom: rgba(38,38,38,0);
  }

  /* 強調文 */
  strong{
  font-weight: 600;
  }

  /* ヘッダーメニュー */
  header{
  width: 100%;
  text-align: right;
  }

  .nav li{
  display: inline-block;
  }

  .nav li + li{
  padding-left: 20px;
  }

  .nav li a{
  color: #262626;
  font-size: 16px;
  border-bottom: none;
  transition: 0.2s;
  }

  .nav li a:hover{
  background-color: transparent;
  filter: blur(3px);
  }

  /* サイトタイトル */
  h1{
  font-size: 70px;
  display: block;
  line-height: 1.4em;
  margin-bottom: 20px;
  }

  /* 見出し */
  h2{
  font-size: 20px;
  padding-bottom: 5px;
  background-image: linear-gradient(90deg, rgba(38,38,38,1) 0 5%, rgba(38,38,38,0.15) 5%);
  background-repeat: no-repeat;
  background-size: 100% 1px;
  background-position: bottom;
  margin-bottom: 30px;
  }

  h3{
  font-size: 15px;
  }

  h3:before{
  content:'[';
  padding-right: 5px;
  }

  h3:after{
  content:']';
  padding-left: 5px;
  }

  /* メインコンテンツ */
  main{
  width: 100%;
  margin: 100px auto 30px;
  }

  /* セクション（見出し＋本文のセット） */
  .section{
  width: 100%;
  margin: 0 auto 70px;
  }

  /* グループ（h3タイトル＋小説リストのセット） */
  .group + .group{
  margin-top: 50px;
  }

  /* リスト */
  .yoko li{
  display: inline-block;
  }

  .yoko li + li{
  padding-left: 5px;
  }

  /* 入力フォームと送信ボタン */
  form{
  display: flex;
  align-items: center;
  }

  input[type="text"],input[type="radio"],input[type="button"],input[type="reset"],input[type="submit"],select,textarea{
  -webkit-appearance: none;
  -moz-appearance: none;
  -webkit-box-shadow: none;
  appearance: none;
  box-shadow: none;
  background: #FFF;
  border-radius: 0;
  color: #262626;
  border:1px #262626 solid;
  width: 30em;
  height:2.0em;
  }

  input:focus, textarea:focus{
  outline: none;
  height:2.0em;
  }

  input[type="submit"]{
  width: auto;
  background-color: #262626;
  border: none;
  color: #FFF;
  padding: 0 10px;
  cursor: pointer;
  transition: 0.2s;
  }

  input[type="submit"]:hover{
  background-color: #FFF;
  color: #262626;
  }

  /* 名前変換フォーム */
  .dream input{
  width: 8em;
  margin-right: 10px;
  padding: 2px 5px 1px;
  line-height: normal;
  }

  .dream input[type="submit"]{
  width: auto;
  padding: 0px 10px;
  line-height: normal;
  }

  /* 小説一覧*/
  .novel{
  padding-left: 15px;
  }

  .caption{
  font-size: 11px;
  padding-bottom: 6px;
  }

  /* 小説本文 */
  .title{
  text-align: right;
  background-image: linear-gradient(-90deg, rgba(38,38,38,1) 0 5%, rgba(38,38,38,0.15) 5%);
  padding-bottom: 30px;
  }

  .text{
  margin: 70px 0;
  }

  .text-footer{
  display: flex;
  justify-content: space-between;
  border-top:  rgba(38,38,38,0.15) solid 1px;
  padding-top: 30px;
  }

  .back{
  width: 50%;
  }

  .page{
  text-align: right;
  width: 50%;
  }

  /* ブログ（note） */
  .note{
  width: 100%;
  padding: 30px 40px 40px;
  background-color: rgba(255,255,255,0.5);
  margin-bottom: 30px;
  }

  .note .back{
  font-size: 12px;
  color: red;
  border: none;
  }

  .note p{
  color: #262626;
  }

  .date{
  font-size: 10px;
  }

  .note h5{
  font-size: 16px;
  }

  .readmore a{
  padding-top: 30px;
  }

  /* フッター */
  footer{
  text-align: center;
  margin-top: 140px;
  font-size: 11px;
  }

  /* 500px以下のデバイスでの見え方 */
  @media screen and (max-width: 500px) {
  .wrap{
  padding: 0 25px 40px;
  }

  main{
  margin-top: 55px;
  }

  h1{
  font-size: 50px;
  }

  .dream input{
  line-height: normal;
  }

  .note{
  padding: 30px 15px 40px;
  }
  }

  /* 移行先で追加 */
  .locked { opacity: 0.4; pointer-events: none; }

toc_html: |-
  <div class="wrap"><br>
  <br>
  <div class="top"><div class="top-inner"><br>
  <h1>Phototaxis</h1><br>
  &gt;&gt;うがった社会人、家族でトリップ。<br>
  今更中学生になって半染松といびつな青春<br>
  </div></div><br>
  <main><div class="main-inner"><br>
  <h2>01　潮凪の春</h2>中学1年生編（私と世界の境界線）<br>
  <a href="/Shiu/texts/phototaxis-01/">01</a>　<a href="/Shiu/texts/phototaxis-02/">02</a>　<a href="/Shiu/texts/phototaxis-03/">03</a>　<a href="/Shiu/texts/phototaxis-04/">04</a>　<a href="/Shiu/texts/phototaxis-05/">05</a>　<a href="/Shiu/texts/phototaxis-06/">06</a>　<a href="/Shiu/texts/phototaxis-07/">07</a>　<a href="/Shiu/texts/phototaxis-08/">08</a>　<a href="/Shiu/texts/phototaxis-09/">09</a>　<a href="/Shiu/texts/phototaxis-10/">10</a>　<a href="/Shiu/texts/phototaxis-11/">11</a>　<a href="/Shiu/texts/phototaxis-12/">12</a>　<a href="/Shiu/texts/phototaxis-13/">13</a>　<a href="/Shiu/texts/phototaxis-14/">14</a><br>
  <br>
  <br>
  <h2>02　輝く世界の君たちは</h2>ＦＦ予選編　（線はいくつもあるけれど）<br>
  <a href="/Shiu/texts/phototaxis-15/">15</a>　<a href="/Shiu/texts/phototaxis-16/">16</a>　<a href="/Shiu/texts/phototaxis-17/">17</a>　<a href="/Shiu/texts/phototaxis-18/">18</a>　<a href="/Shiu/texts/phototaxis-19/">19</a>　<a href="/Shiu/texts/phototaxis-20/">20</a>　<a href="/Shiu/texts/phototaxis-21/">21</a>　<a href="/Shiu/texts/phototaxis-22/">22</a>　<a href="/Shiu/texts/phototaxis-23/">23</a>　<a href="/Shiu/texts/phototaxis-24/">24</a>　<a href="/Shiu/texts/phototaxis-25/">25</a>　<a href="/Shiu/texts/phototaxis-26/">26</a>　<a href="/Shiu/texts/phototaxis-27/">27</a>　<a href="/Shiu/texts/phototaxis-28/">28</a><br>
  <a href="/Shiu/texts/phototaxis-29/">28</a>　<a href="/Shiu/texts/phototaxis-30/">29</a>　<a href="/Shiu/texts/phototaxis-31/">30</a>　<a href="/Shiu/texts/phototaxis-32/">31</a>　<a href="/Shiu/texts/phototaxis-33/">32</a>　<a href="/Shiu/texts/phototaxis-34/">33</a>　<a href="/Shiu/texts/phototaxis-35/">34</a>　<a href="/Shiu/texts/phototaxis-36/">35</a>　<a href="/Shiu/texts/phototaxis-37/">36</a>　<a href="/Shiu/texts/phototaxis-38/">37</a>　<a href="/Shiu/texts/phototaxis-39/">38</a>　<a href="/Shiu/texts/phototaxis-40/">39</a>　<a href="/Shiu/texts/phototaxis-41/">40</a>　<a href="/Shiu/texts/phototaxis-42/">41</a>　<br>
  <br>
  <br>
  <h2>03　憧れなんておこがましい</h2>ＦＦ本選編　（それは私が手に入れようともしなかったもの）<br>
  <a href="/Shiu/texts/phototaxis-43/">42</a>　<a href="/Shiu/texts/phototaxis-44/">43</a>　<a href="/Shiu/texts/phototaxis-45/">44</a>　<a href="/Shiu/texts/phototaxis-46/">45</a>　<a href="/Shiu/texts/phototaxis-47/">46</a>　<a href="/Shiu/texts/phototaxis-48/">47</a>　<a href="/Shiu/texts/phototaxis-49/">48</a>　<a href="/Shiu/texts/phototaxis-50/">49</a>　<a href="/Shiu/texts/phototaxis-51/">50</a>　<a href="/Shiu/texts/phototaxis-52/">51</a>　<a href="/Shiu/texts/phototaxis-53/">52</a><br>
  <br>
  <br>
  <h2>04　大気圏を飛び越えて</h2>ＦＦ決勝　（それでも焦がれた光がある）<br>
  <a href="/Shiu/texts/phototaxis-54/">53</a>　<a href="/Shiu/texts/phototaxis-55/">54</a>　<a href="/Shiu/texts/phototaxis-56/">55</a>　<a href="/Shiu/texts/phototaxis-57/">56</a>　<a href="/Shiu/texts/phototaxis-58/">57</a>　<a href="/Shiu/texts/phototaxis-59/">58</a>　<a href="/Shiu/texts/phototaxis-60/">59</a>　<a href="/Shiu/texts/phototaxis-61/">60</a>　<a href="/Shiu/texts/phototaxis-62/">61</a>　<a href="/Shiu/texts/phototaxis-63/">62</a>　<a href="/Shiu/texts/phototaxis-64/">63</a><br>
  </div></main></div><br>
  Template by <a class="back" href="https://nanos.jp/mellow100/">mellow.</a><br>
  <br>
---
