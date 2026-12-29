# Learning Playground 學習遊樂場

讓老師把抽象概念變成能操作、討論的課堂體驗。以 React、TypeScript 與 Vite 製作；使用 Arial、卡其色背景和原創 SVG 插畫，不需要外部照片或字型服務。

## 開發

需要 Node.js 24（或以上）。

```sh
npm ci
npm run dev
```

```sh
npm test        # 驗證教材的數學模型
npm run build  # TypeScript 檢查與正式版建置
npm run preview
```

## 功能

- 科目首頁、雙語搜尋、科目篩選與搜尋無結果提示。
- 繁體中文／英文切換；語言偏好儲存在本機瀏覽器。
- 各科目有獨立頁面，使用 hash 路由，相容 GitHub Pages 與瀏覽器前進／後退。
- `#/physics`：調整發射角度、速度，播放拋物線運動，顯示射程、高度、時間。
- `#/linear-algebra`：調整 2×2 矩陣，觀察單位正方形、向量和行列式。
- `#/geography`：操作經緯網格、辨識半球、定位四座示範城市。
- 響應式排版、鍵盤焦點、語意標籤與減少動態效果支援。

## 程式結構

```text
src/
  App.tsx                    # 導覽、首頁與科目頁
  content.ts                 # 科目資料與雙語文案
  components/Artwork.tsx     # 可重用的原創 SVG 插畫
  components/Experiments.tsx # 延遲載入的互動教材與共用滑桿
  lib/learning.ts            # 獨立的數學模型
  lib/learning.test.ts       # 模型測試
  styles.css                # 響應式樣式
```

新增教材時，可擴充 `content.ts` 的資料，並在 `Experiments.tsx` 加入互動元件。此版本每個科目提供一份教材，沒有後端、帳號或追蹤服務。

## GitHub Pages

`.github/workflows/deploy.yml` 會在推送 `main` 時執行測試、建置及部署。在 GitHub 專案的 **Settings → Pages → Build and deployment** 選擇 **GitHub Actions**。Vite 使用相對資源路徑，可部署至專案子目錄。

## 教學模型

拋物線模型假設地面平坦、起終點同高、不計空氣阻力。線性變換使用標準列主序的 2×2 矩陣。經緯網格是平面示意圖，城市座標取整數，不適合用來量測實際距離。
