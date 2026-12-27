# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Single self-contained HTML file (inline CSS/JS, no build step, no external network dependencies). Delegated: the user chose a single HTML file for frictionless sending and hosting.

## Users

Primary: 互联网医院合作医生, receiving a monthly medical news digest on a phone (often in WeChat or WeCom) during a short break between patients or after work. Secondary: 医学资讯编辑, who sends the digest and may need to copy individual source links.

## Product Purpose

Help doctors quickly scan recent, clinically relevant medical news by department and read concise, source-backed summaries without filtering information themselves. Success means a doctor can open the link, find a relevant department within seconds, and read or forward an item with confidence.

## Positioning

A curated, verifiable monthly digest rather than a news feed: every item carries its release date, issuing body or journal, content type, faithful key points, and the original source link. The interface is organized around department-first wayfinding and mobile reading.

## Operating Context

Opened from a link or the HTML file itself on a mobile phone, often inside WeChat. The reader may have limited time and limited bandwidth, may want to jump directly to one department, search a familiar term, expand one item, copy the source link, or forward the page to a colleague.

## Capabilities and Constraints

Single `index.html` with all 46 items embedded as data. No backend, no login, no analytics, no external fonts or scripts. Must work offline. Mobile-first layout for 360–430 px widths, also usable on tablets/desktops. Features: masthead and issue date range, department navigation, search, department grouping, expandable item cards, copy-link feedback, native share when available, back-to-top and reading progress.

## Brand Commitments

Generic masthead: “医学资讯月报”. No hospital, internet hospital, or department name; no logo. Voice: authoritative, precise, restrained, in simplified Chinese.

## Evidence on Hand

The 46 items from the previous report, each with verified title, publication date, issuing organization/journal, content type, 3–4 factual key points, and original link. No photographs, illustrations, or logo assets are available; do not fabricate institution logos or claims.

## Product Principles

- 可信优先：来源、日期和原文链接始终可见。
- 快速选择：先按科室定位，再读单条。
- 精读友好：标题可扫读，原文重点可展开、可收起。
- 分享无摩擦：单文件、可离线、可复制链接、可调用系统分享。
- 克制表达：不做营销化包装，不用夸张视觉压过内容。

## Accessibility & Inclusion

Target mobile widths 360–430 px with comfortable body text (≥15–16 px), touch targets ≥44 px, contrast ≥4.5:1 for body text, visible focus styles, semantic landmarks, `prefers-reduced-motion` support.
