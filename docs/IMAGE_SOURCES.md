# 图片来源清单（Image sources）

本站所有图片均为本地文件（`public/images/**`），页面运行时不请求任何外部图床。

来源：**Unsplash**（https://unsplash.com ），遵循 [Unsplash License](https://unsplash.com/license) ：可免费用于商业与非商业用途，无需署名（我们仍在此处记录来源以便追溯）。

下载方式：`https://images.unsplash.com/<photo-id>?fm=jpg&fit=crop&crop=entropy&w=<宽>&h=<高>&q=82`，随后用 sharp 转换为 webp（quality 78）写入目标路径；文件名保持不变，页面代码无需改动。

复现脚本：`node scripts/fetch-images.mjs`（可加 `--only=<路径片段>` 单独重下；如需代理：`$env:IMAGE_PROXY='http://127.0.0.1:7899'`）。

| 站点文件 | 裁剪尺寸 | 大小 | Unsplash photo id | 题材 |
| --- | --- | --- | --- | --- |
| `/images/home/hero-mold.webp` | 1600×1200 | 244 KB | `photo-1787039467622-ddec5c24320c` | CNC machines and metalworking tools in a bright industrial manufacturing workshop |
| `/images/home/plastic-mold-home.webp` | 1200×750 | 33 KB | `photo-1676646606766-f8325cac7faf` | Close-up of a steel mold / tooling block |
| `/images/home/metal-mold-home.webp` | 1200×750 | 22 KB | `photo-1738162837340-da3e7a323a09` | Operator working at a sheet-metal machine in a factory |
| `/images/home/production-home.webp` | 1200×750 | 109 KB | `photo-1647427060118-4911c9821b82` | Factory floor filled with machines |
| `/images/home/conformal-cooling-home.webp` | 1200×750 | 45 KB | `photo-1769147339214-076740872485` | Two metal mechanical parts on engineering blueprints |
| `/images/home/cnc-machining-home.webp` | 1200×750 | 67 KB | `photo-1666634157070-6fd830fb5672` | Metal rod in a lathe chuck being machined |
| `/images/home/metal-3d-printing-home.webp` | 1200×750 | 36 KB | `photo-1642969164999-979483e21601` | Close-up of an additive manufacturing machine with blue light |
| `/images/home/quality-control-home.webp` | 1200×750 | 55 KB | `photo-1581092160562-40aa08e78837` | Caliper measuring technical engineering drawings |
| `/images/services/plastic-mold-main.webp` | 1600×1100 | 136 KB | `photo-1777464375799-768774f30542` | Industrial factory interior with machinery |
| `/images/services/conformal-cooling-main.webp` | 1600×1100 | 466 KB | `photo-1606337321936-02d1b1a4d5ef` | Assorted precision metal gears and machined parts |
| `/images/services/metal-mold-main.webp` | 1600×1100 | 128 KB | `photo-1701788607416-f1b5dd5a09ec` | Batch of stamped metal parts |
| `/images/services/cnc-machining-main.webp` | 1600×1100 | 201 KB | `photo-1717386255773-1e3037c81788` | Large CNC machine in a manufacturing hall |
| `/images/services/metal-3d-printing-main.webp` | 1600×1100 | 58 KB | `photo-1638959492386-f9a68d55c374` | Close-up of a metal additive manufacturing machine |
| `/images/services/production-main.webp` | 1600×1100 | 168 KB | `photo-1496247749665-49cf5b1022e9` | Interior of a large industrial factory |
| `/images/services/quality-control-main.webp` | 1600×1100 | 74 KB | `photo-1758873263563-5ba4aa330799` | Digital caliper measuring a machined metal part |
| `/images/factory/factory.webp` | 1600×1000 | 171 KB | `photo-1589793463357-5fb813435467` | Workers in blue uniforms at an assembly line in a large factory |
| `/images/cases/case-01-cover.webp` | 1200×750 | 86 KB | `photo-1730705788367-dbd288c40ee7` | Factory hall filled with machines |
| `/images/cases/case-02-cover.webp` | 1200×750 | 83 KB | `photo-1697698532634-ea59b636ccea` | Steel coils lined up in a warehouse |
| `/images/cases/case-03-cover.webp` | 1200×750 | 29 KB | `photo-1723632670536-e3104577a19c` | Machined metal parts on a workbench |
| `/images/cases/automotive_conformal_cooling_mold_case_study/hero.webp` | 1200×750 | 73 KB | `photo-1740209475472-aa7d280f7452` | Machine cutting a piece of metal |
| `/images/cases/automotive_conformal_cooling_mold_case_study/challenge.webp` | 1200×750 | 69 KB | `photo-1764037047390-b64587b70c76` | Machinist working on a lathe in a workshop |
| `/images/cases/automotive_conformal_cooling_mold_case_study/engineering.webp` | 1200×750 | 39 KB | `photo-1581094488379-6a10d04c0f04` | Engineers discussing a technical drawing at a table |
| `/images/cases/automotive_conformal_cooling_mold_case_study/process.webp` | 1200×750 | 84 KB | `photo-1764114235891-66ff86abaf87` | Industrial laser cutter working on metal sheet |
| `/images/cases/automotive_conformal_cooling_mold_case_study/result.webp` | 1200×750 | 264 KB | `photo-1769971361854-9e0927a2d8dc` | Close-up of intricate metal parts and gears |
| `/images/ai/case001_detail.webp` | 1200×750 | 44 KB | `photo-1715433675788-9e0fb059d928` | Close-up of precision metal discs |
| `/images/ai/case001_engineering.webp` | 1200×750 | 43 KB | `photo-1764740093413-0faeb443f764` | Hands holding glasses over design blueprints |
| `/images/ai/case001_technical.webp` | 1200×750 | 62 KB | `photo-1486262715619-67b85e0b08d3` | Detailed engine component on a dark background |

生成时间：2026-12-30T08:30:51.471Z
