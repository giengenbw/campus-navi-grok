<p align="center">
  <img src="assets/logo.png" alt="ZIEGLER Campus Navi" width="128" />
</p>

<h1 align="center">ZIEGLER Campus Navi</h1>

<p align="center">Web application for the site map, floors, desks, and people directory of Werk Giengen at Albert Ziegler GmbH. Campus data stays in the browser.</p>

<p align="center">
  <a href="#readme-en"><img alt="English" src="https://img.shields.io/badge/English-EN-0F766E?style=for-the-badge" /></a>
  <a href="#readme-de"><img alt="Deutsch" src="https://img.shields.io/badge/Deutsch-DE-0F766E?style=for-the-badge" /></a>
  <a href="#readme-zh"><img alt="中文" src="https://img.shields.io/badge/%E4%B8%AD%E6%96%87-ZH-0F766E?style=for-the-badge" /></a>
</p>

<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-React-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="version" src="https://img.shields.io/badge/version-n%2Fa-0F172A?style=flat-square" />
  <img alt="status" src="https://img.shields.io/badge/status-internal-B45309?style=flat-square" />
</p>

<a id="readme-en"></a>

## English

### Overview

ZIEGLER Campus Navi shows a two-dimensional site map, opens a building onto its floors, and keeps desks, rooms, and zones with the people assigned to them. The default site in the built-in seed data is Werk Giengen. The page language is German (`html lang="de"`).

Edits are stored in the browser. Publishing the application does not by itself give every user the same campus database. The seed footprints and sample people are starting data, not a confirmed drawing or directory.

### What it does

- Site map with pan, zoom, and an arrange mode (`Anordnen`) for building position and size.
- Buildings have a code, a name, and floors. The floor studio edits items of kind `desk`, `room`, or `zone`, including position, size, and rotation.
- A desk is `fixed` (`Festplatz`) or `shared` (`Flexplatz`). A person record has name, email, phone, and team. A room can store a capacity.
- `Personen` searches people and jumps to the matching desk. `Freie Plätze` lists unassigned desks.
- Undo and redo apply to campus edits. The header shows whether the browser saved the data.
- The `Daten` menu exports `ziegler-campus.json`, exports an HTML snapshot, imports JSON (this replaces the campus currently in the browser), loads the sample plan, and can download `ziegler-campus-offline.html`.
- The web app persists to `localStorage` key `ziegler-campus-v2`. A downloaded offline HTML file uses `ziegler-campus-file-cache-v1` plus a file id, so later edits in that file stay in that browser until site data is cleared. A newly exported file gets a new id.

The shell includes platform modules for authentication, database connectors, and WebRTC. The campus screen at `/` reads and writes the browser store described above. Those extra modules are not a shared campus directory.

### Repository layout

- `src/components/campus/` — `app.tsx`, `site-map.tsx`, `studio.tsx`, `people.tsx`, `store.tsx`, `viewport.tsx`, `ui.tsx`
- `src/lib/campus.ts` — types, seed footprints, search, statistics, storage keys
- `src/lib/campus-html-export.ts` — HTML export
- `src/routes/` — TanStack Router root and index route
- `src/lib/auth/`, `src/lib/app-data/`, `src/lib/multiplayer/` — platform infrastructure
- `scripts/` — dev wrapper, offline build, migration, tests
- `package.json`, `vite.config.ts`, `vercel.json`, `startup.sh`

### Requirements

- Node.js 22 is the version named in the existing project notes. `package.json` does not set an `engines` field.
- npm, using the checked-in `package-lock.json`.
- A current Chrome, Edge, Firefox, or Safari.

The UI stack is React 19, TypeScript, TanStack Router / TanStack Start, Vite, and Tailwind CSS 4.

### Quick start

```bash
npm install
npm run dev
```

The dev server listens on port 8080 (`http://localhost:8080`). `npm run dev` first runs `build:offline`.

Other scripts in `package.json`:

| Command | Effect |
|---|---|
| `npm run build` | Production Vite build, then `npm run db:migrate` |
| `npm run build:dev` | Vite build in development mode |
| `npm run preview` | Preview the build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm test` | Node test runner on the scripts and library tests named in `package.json` |
| `npm run db:migrate` | Applies `migrations/` when `DATABASE_URL` is set |

`scripts/migrate.mjs` skips the remote migration when `DATABASE_URL` is unset and prints that it is skipping. `startup.sh` starts `npm run dev` only if port 8080 is not already answering; it is a container helper and assumes the working directory `/workspace`.

`vercel.json` sets the install command for a Vercel deployment. A deployment still leaves campus records in each browser unless a separate shared store is added.

### Notes

- Import replaces the campus in the current browser. Export a JSON backup first.
- JSON import checks the basic campus shape. It is not a full audit of fields or assignments.
- Clearing site data, changing browser, or copying only the HTML file to another computer falls back to the snapshot that was inside the file at export time.
- There is no root `LICENSE` file. Do not assume the code may be reused under an open-source license.

<a id="readme-de"></a>

## Deutsch

### Überblick

ZIEGLER Campus Navi zeigt einen zweidimensionalen Lageplan, öffnet ein Gebäude auf seine Etagen und hält Arbeitsplätze, Räume und Zonen samt zugeordneter Personen. Der vorgegebene Standort in den mitgelieferten Startdaten ist Werk Giengen. Die Seitensprache ist Deutsch (`html lang="de"`).

Änderungen bleiben im Browser. Die Veröffentlichung der Anwendung erzeugt nicht von selbst für alle Benutzer dieselbe Campus-Datenbank. Die Startumrisse und Beispielpersonen sind Anfangsdaten, keine bestätigte Zeichnung oder ein bestätigtes Verzeichnis.

### Funktionsumfang

- Lageplan mit Verschieben, Zoom und Anordnen-Modus (`Anordnen`) für Position und Größe der Gebäude.
- Gebäude haben Kennung, Namen und Etagen. Das Etagenstudio bearbeitet Elemente der Art `desk`, `room` oder `zone`, einschließlich Position, Größe und Drehung.
- Ein Arbeitsplatz ist `fixed` (`Festplatz`) oder `shared` (`Flexplatz`). Ein Personendatensatz enthält Name, E-Mail, Telefon und Team. Ein Raum kann eine Kapazität speichern.
- `Personen` sucht Personen und springt zum zugehörigen Platz. `Freie Plätze` listet nicht zugeordnete Plätze.
- Rückgängig und Wiederholen gelten für Campus-Änderungen. Die Kopfzeile zeigt, ob der Browser gespeichert hat.
- Das Menü `Daten` exportiert `ziegler-campus.json`, exportiert eine HTML-Momentaufnahme, importiert JSON (ersetzt den Campus im aktuellen Browser), lädt den Beispielplan und kann `ziegler-campus-offline.html` herunterladen.
- Die Webanwendung schreibt in den `localStorage`-Schlüssel `ziegler-campus-v2`. Eine heruntergeladene Offline-HTML-Datei nutzt `ziegler-campus-file-cache-v1` plus eine Dateikennung. Spätere Änderungen an dieser Datei bleiben in diesem Browser, bis die Websitedaten gelöscht werden. Eine neu exportierte Datei erhält eine neue Kennung.

Die Hülle enthält Plattformmodule für Anmeldung, Datenbankanschlüsse und WebRTC. Die Campus-Ansicht unter `/` liest und schreibt den oben beschriebenen Browserspeicher. Diese Zusatzmodule sind kein gemeinsames Campus-Verzeichnis.

### Repository-Struktur

- `src/components/campus/` — `app.tsx`, `site-map.tsx`, `studio.tsx`, `people.tsx`, `store.tsx`, `viewport.tsx`, `ui.tsx`
- `src/lib/campus.ts` — Typen, Startumrisse, Suche, Kennzahlen, Speicherschlüssel
- `src/lib/campus-html-export.ts` — HTML-Export
- `src/routes/` — TanStack-Router-Wurzel und Indexroute
- `src/lib/auth/`, `src/lib/app-data/`, `src/lib/multiplayer/` — Plattforminfrastruktur
- `scripts/` — Entwicklungshülle, Offline-Build, Migration, Tests
- `package.json`, `vite.config.ts`, `vercel.json`, `startup.sh`

### Voraussetzungen

- Node.js 22 ist die in den vorhandenen Projektnotizen genannte Version. `package.json` setzt kein Feld `engines`.
- npm mit der eingecheckten `package-lock.json`.
- Ein aktueller Browser: Chrome, Edge, Firefox oder Safari.

Die Oberfläche verwendet React 19, TypeScript, TanStack Router / TanStack Start, Vite und Tailwind CSS 4.

### Schnellstart

```bash
npm install
npm run dev
```

Der Entwicklungsserver lauscht auf Port 8080 (`http://localhost:8080`). `npm run dev` führt zuerst `build:offline` aus.

Weitere Skripte in `package.json`:

| Befehl | Wirkung |
|---|---|
| `npm run build` | Vite-Produktionsbuild, danach `npm run db:migrate` |
| `npm run build:dev` | Vite-Build im Development-Modus |
| `npm run preview` | Build-Vorschau |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm test` | Node-Testrunner für die in `package.json` genannten Skript- und Bibliothekstests |
| `npm run db:migrate` | Wendet `migrations/` an, wenn `DATABASE_URL` gesetzt ist |

`scripts/migrate.mjs` überspringt die entfernte Migration, wenn `DATABASE_URL` fehlt, und gibt das Überspringen aus. `startup.sh` startet `npm run dev` nur, wenn Port 8080 noch nicht antwortet. Das Skript ist eine Container-Hilfe und setzt das Arbeitsverzeichnis `/workspace` voraus.

`vercel.json` setzt den Installationsbefehl für eine Vercel-Bereitstellung. Eine Bereitstellung belässt die Campusdaten weiterhin in jedem Browser, solange kein gemeinsamer Speicher ergänzt wird.

### Hinweise

- Import ersetzt den Campus im aktuellen Browser. Zuvor eine JSON-Sicherung exportieren.
- Der JSON-Import prüft die grundlegende Campus-Form. Er ist keine vollständige Prüfung der Felder oder Zuordnungen.
- Werden Websitedaten gelöscht, der Browser gewechselt oder nur die HTML-Datei auf einen anderen Rechner kopiert, gilt die Momentaufnahme, die beim Export in der Datei stand.
- Eine `LICENSE`-Datei im Stammverzeichnis fehlt. Eine Nutzung unter einer Open-Source-Lizenz ist nicht anzunehmen.

<a id="readme-zh"></a>

## 中文

### 概述

ZIEGLER Campus Navi 用于查看 Albert Ziegler GmbH 旗下 Werk Giengen 的二维厂区地图、楼层、工位和人员目录。默认种子数据中的园区是 Werk Giengen。页面语言为德文（`html lang="de"`）。

编辑结果保存在浏览器中。仅仅部署应用，并不会让所有用户共享同一份园区数据库。内置建筑轮廓和示例人员是初始数据，不是已经确认的图纸或通讯录。

### 功能

- 园区地图支持平移、缩放，以及调整建筑位置和尺寸的排列模式（`Anordnen`）。
- 建筑包含编号、名称和楼层。楼层编辑器维护 `desk`、`room` 或 `zone`，包括位置、尺寸和旋转。
- 工位为 `fixed`（`Festplatz`）或 `shared`（`Flexplatz`）。人员记录包含姓名、电子邮箱、电话和团队。房间可以保存容量。
- `Personen` 检索人员并跳转到对应工位。`Freie Plätze` 列出未分配工位。
- 园区编辑支持撤销和重做。页眉会显示浏览器是否已保存。
- `Daten` 菜单可导出 `ziegler-campus.json`、导出 HTML 快照、导入 JSON（替换当前浏览器中的园区）、加载示例平面图，以及下载 `ziegler-campus-offline.html`。
- 网页版写入 `localStorage` 键 `ziegler-campus-v2`。下载的离线 HTML 使用 `ziegler-campus-file-cache-v1` 加文件编号，因此该文件之后的修改会留在这台浏览器里，直到清除站点数据。新导出的文件使用新编号。

应用外壳包含认证、数据库连接和 WebRTC 等平台模块。`/` 上的园区界面读写的是上述浏览器存储。这些附加模块并不是共享的园区目录。

### 仓库结构

- `src/components/campus/` — `app.tsx`、`site-map.tsx`、`studio.tsx`、`people.tsx`、`store.tsx`、`viewport.tsx`、`ui.tsx`
- `src/lib/campus.ts` — 类型、种子轮廓、搜索、统计和存储键
- `src/lib/campus-html-export.ts` — HTML 导出
- `src/routes/` — TanStack Router 根路由和首页路由
- `src/lib/auth/`、`src/lib/app-data/`、`src/lib/multiplayer/` — 平台基础设施
- `scripts/` — 开发包装、离线构建、迁移和测试
- `package.json`、`vite.config.ts`、`vercel.json`、`startup.sh`

### 环境要求

- 现有项目说明写的是 Node.js 22。`package.json` 没有设置 `engines`。
- 使用已检入的 `package-lock.json` 通过 npm 安装。
- 当前版本的 Chrome、Edge、Firefox 或 Safari。

界面技术为 React 19、TypeScript、TanStack Router / TanStack Start、Vite 和 Tailwind CSS 4。

### 快速开始

```bash
npm install
npm run dev
```

开发服务器监听 8080 端口（`http://localhost:8080`）。`npm run dev` 会先执行 `build:offline`。

`package.json` 中的其他脚本：

| 命令 | 作用 |
|---|---|
| `npm run build` | Vite 生产构建，然后执行 `npm run db:migrate` |
| `npm run build:dev` | 以 development 模式构建 |
| `npm run preview` | 预览构建结果 |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm test` | 按 `package.json` 中列出的脚本和库测试运行 Node 测试器 |
| `npm run db:migrate` | 设置了 `DATABASE_URL` 时应用 `migrations/` |

未设置 `DATABASE_URL` 时，`scripts/migrate.mjs` 会跳过远程迁移并打印说明。`startup.sh` 仅在 8080 端口尚未响应时启动 `npm run dev`。它是容器辅助脚本，并假定工作目录为 `/workspace`。

`vercel.json` 为 Vercel 部署设置安装命令。在增加独立的共享存储之前，部署后的园区记录仍然留在各个浏览器里。

### 说明

- 导入会替换当前浏览器中的园区。请先导出 JSON 备份。
- JSON 导入只检查基本的园区结构，并不是对全部字段或分配关系的审计。
- 清除站点数据、更换浏览器，或只把 HTML 文件复制到另一台计算机时，以导出时写在文件里的快照为准。
- 根目录没有 `LICENSE` 文件。不要假定代码可以按开源许可证使用。
