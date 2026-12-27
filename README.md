# 雪线 · Snowline

[在线使用 · Open the guide](https://snowline-ski.partedthistle2.chatgpt.site)

双板滑雪中英双语指南。打开 `index.html`，从学习路线进入，或按动作、问题和考核名称搜索。动画支持暂停、逐步观察、慢放、镜像与多视角切换。右上角可切换语言。

A mobile-friendly alpine skiing guide in Chinese and English. Start with wedge turns, progress to parallel skiing, or explore carving, bumps and powder. Search in either language.

- 135 drills including 77 animations
- 101 troubleshooting topics and 58 PSIA Alpine assessment activities
- Video links including a Deb Armstrong collection
- Hourly upper-mountain forecasts for 399 US ski areas and sectors across 36 states

## 本地运行 · Run locally

直接用浏览器打开 `index.html` 即可离线查看教学和动画。视频和更新天气需要网络。语言、练习记录和天气缓存保存在当前浏览器中。

Open `index.html` directly or run `python3 -m http.server 8000` in this directory and visit http://localhost:8000. All CSS, JavaScript, animation code and lesson data are embedded in the HTML. No build step or API key is required.

## GitHub Pages

In Settings → Pages, choose **Deploy from a branch**, then **main** and **/ (root)**. Save the settings. The empty `.nojekyll` file enables direct static hosting.

## 数据来源 · Data credits

- [Open-Meteo](https://open-meteo.com/) model forecasts. Wind is measured at model height 10 m. Check local lift notices and mountain conditions.
- Forecast points derived from [OpenSkiMap](https://openskimap.org/) and © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Download the point dataset under **Summit weather → Map credits & downloads**.
- Teaching videos are linked to their original publishers. Check the relevant PSIA division for current assessment requirements.

## 安装到主屏幕 · Install

在手机浏览器打开网站，点击首页底部的「安装雪线 App」。iPhone 和 iPad 在 Safari 中点「分享」→「添加到主屏幕」。首次联网打开后，等待页面资源缓存完成。训练和动画支持离线查看，天气更新及视频需要联网。

Use the Install Snowline button on the home screen or the browser’s install menu. On iOS use Safari → Share → Add to Home Screen. Serve the entire directory over HTTPS or localhost. The manifest, icons and service worker use relative URLs so the app supports a GitHub Pages subdirectory. If the cached file list changes, increment the cache version in `sw.js`.

## 雪板保养 · Ski care

The offline guide includes waxing intervals, edge care, a storage checklist and an alpine binding reference calculator. The calculator uses the [Armada Technical Manual 2022/23, pp. 68–69](https://www.snowcountry.eu/media/wysiwyg/SnowHow/ski-bindings/manuals/Armada_technical_manual_2023.pdf#page=68) for types I–III and refers skiers under 22 kg to a shop. A technician must check compatibility and test the actual release torques with the skier’s boots.
