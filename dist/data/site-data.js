// 由 node scripts/rankings.js build 生成，请修改 data/snapshots 后重新生成。
window.RANKINGS_DATA = {
  "current": {
    "id": "2026-12-01T02-40Z",
    "schemaVersion": 1,
    "checkedAt": "2026-12-01T11:40:39+09:00",
    "checkedBy": "Codex · LMArena 榜单同步",
    "summary": "同步 LMArena 网页 3D 应用榜的官方前 15 名及置信区间。",
    "notes": [
      "LMArena 网页 3D 榜采用 GPT Site 已核验的官方快照，前三名与官网一致。其余榜单沿用此前的快照数据。"
    ],
    "categories": [
      {
        "id": "frontend",
        "label": "前端能力",
        "description": "从网页应用整体表现，到特定设计与交付任务。",
        "representativeBoard": "webdev-overall",
        "selectionReason": "用同一提示生成网页应用，适合先看前端整体表现。"
      },
      {
        "id": "design",
        "label": "视觉设计",
        "description": "品牌、平面、矢量图形和演示文稿",
        "representativeBoard": "asage-designbench",
        "selectionReason": "由专业设计师评审品牌、包装与版式，适合判断平面设计交付。"
      },
      {
        "id": "3d",
        "label": "3D",
        "description": "交互场景、Blender 作品和从图片生成的 3D 资产",
        "representativeBoard": "webdev-3d",
        "selectionReason": "根据真实用户投票比较浏览器里的 3D 游戏、场景、模拟和应用。"
      },
      {
        "id": "text",
        "label": "文本",
        "description": "综合对话与创意写作",
        "representativeBoard": "lmarena-text",
        "selectionReason": "覆盖多种日常对话任务，适合先看模型的通用文本表现。"
      },
      {
        "id": "image",
        "label": "生图",
        "description": "根据文字提示生成图像",
        "representativeBoard": "arena-t2i",
        "selectionReason": "覆盖多类文字提示，适合先看通用生图表现。"
      },
      {
        "id": "edit",
        "label": "改图",
        "description": "按文字指令修改参考图",
        "representativeBoard": "lmarena-edit",
        "selectionReason": "评估按指令修改单张参考图的效果，适合选择修图模型。"
      },
      {
        "id": "video",
        "label": "视频",
        "description": "文生视频、图生视频、商业广告、影视、动态设计和视频编辑",
        "representativeBoard": "aa-i2v",
        "selectionReason": "以参考图生成带声音的视频，适合选用需要画面和声音一同交付的模型。"
      }
    ],
    "boards": [
      {
        "id": "webdev-overall",
        "category": "frontend",
        "title": "Arena WebDev 综合榜",
        "label": "LMArena WebDev 总榜",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/code/webdev",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/webdev/latest"
        },
        "officialDate": "2026-11-23",
        "coverage": "官方可见前 15 名，非全榜",
        "method": "双盲对抗：两个模型按同一提示生成 Web 应用，投票后按 Bradley-Terry 得分。官方页标注 1,047,754 票。不同努力档位（如 xHigh 与 High）按官方分行保留。",
        "rows": [
          {
            "rank": 1,
            "name": "Claude Fable 5.2 (xHigh)",
            "provider": "Anthropic",
            "score": 1822,
            "modelId": "claude-fable-5.2",
            "ci": "1806–1837",
            "extra": "2,159 票"
          },
          {
            "rank": 2,
            "name": "Claude Opus 5.5 (Max)",
            "provider": "Anthropic",
            "score": 1820,
            "modelId": "claude-opus-5.5",
            "ci": "1810–1831",
            "extra": "5,121 票"
          },
          {
            "rank": 3,
            "name": "Claude Sonnet 5.5 (xHigh)",
            "provider": "Anthropic",
            "score": 1773,
            "modelId": "claude-sonnet-5.5-xhigh",
            "ci": "1764–1782",
            "extra": "6,973 票"
          },
          {
            "rank": 4,
            "name": "Gemini 4 Carbon (High)",
            "provider": "Google",
            "score": 1769,
            "modelId": "gemini-4-carbon",
            "ci": "1754–1784",
            "extra": "2,091 票"
          },
          {
            "rank": 5,
            "name": "Gemini 4 Neon (xHigh)",
            "provider": "Google",
            "score": 1765,
            "modelId": "gemini-4-neon",
            "ci": "1752–1779",
            "extra": "2,308 票"
          },
          {
            "rank": 6,
            "name": "GPT-6 Astra (Max)",
            "provider": "OpenAI",
            "score": 1764,
            "modelId": "gpt-6-astra",
            "ci": "1756–1772",
            "extra": "9,541 票"
          },
          {
            "rank": 7,
            "name": "GPT-6.2 Astra (Max)",
            "provider": "OpenAI",
            "score": 1761,
            "modelId": "gpt-6.2-astra",
            "ci": "1746–1775",
            "extra": "2,170 票"
          },
          {
            "rank": 8,
            "name": "GPT-6.2 Sol (Max)",
            "provider": "OpenAI",
            "score": 1755,
            "modelId": "gpt-6.2-sol",
            "ci": "1741–1769",
            "extra": "2,336 票"
          },
          {
            "rank": 9,
            "name": "Qwen4-Max (xHigh)",
            "provider": "Alibaba",
            "score": 1752,
            "modelId": "qwen4-max",
            "ci": "1737–1768",
            "extra": "1,794 票"
          },
          {
            "rank": 10,
            "name": "GPT-6.1 Sol (Max)",
            "provider": "OpenAI",
            "score": 1745,
            "modelId": "gpt-6.1-sol",
            "ci": "1736–1754",
            "extra": "6,737 票"
          },
          {
            "rank": 11,
            "name": "Claude Fable 5.1 (Max)",
            "provider": "Anthropic",
            "score": 1742,
            "modelId": "claude-fable-5.1",
            "ci": "1734–1749",
            "extra": "10,805 票"
          },
          {
            "rank": 12,
            "name": "Muse Wonder Full (Max)",
            "provider": "Meta",
            "score": 1724,
            "modelId": "muse-wonder-full",
            "ci": "1709–1738",
            "extra": "2,049 票"
          },
          {
            "rank": 13,
            "name": "Claude Sonnet 5.5 (High)",
            "provider": "Anthropic",
            "score": 1715,
            "modelId": "claude-sonnet-5.5-high",
            "ci": "1708–1723",
            "extra": "9,129 票"
          },
          {
            "rank": 14,
            "name": "Gemini 4 Hydrogen (xHigh)",
            "provider": "Google",
            "score": 1701,
            "modelId": "gemini-4-hydrogen",
            "ci": "1687–1716",
            "extra": "2,012 票"
          },
          {
            "rank": 15,
            "name": "Claude Opus 5 (Max)",
            "provider": "Anthropic",
            "score": 1692,
            "modelId": "claude-opus-5",
            "ci": "1685–1698",
            "extra": "19,435 票"
          }
        ],
        "notes": [
          "区间与单模型票数来自 Arena 官方数据集。"
        ],
        "module": "Arena 前端榜",
        "role": "官方综合榜",
        "carriedForward": {
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前人类评测顺序、榜首分数与总票数，但页面混入 AutoEval 行，且本次无法稳定取得人类前 15 名全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        }
      },
      {
        "id": "webdev-games",
        "category": "frontend",
        "title": "游戏开发",
        "label": "LMArena WebDev 游戏",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/code/webdev/gaming"
        },
        "officialDate": "2026-11-23",
        "coverage": "官方可见前 15 名，非全榜",
        "method": "WebDev 的游戏子榜，口径与总榜相同但任务不同。官方页标注 288,194 票。不可与总榜或 HTML 子榜加总。",
        "rows": [
          {
            "rank": 1,
            "name": "Claude Opus 5.5 (Max)",
            "provider": "Anthropic",
            "modelId": "claude-opus-5.5",
            "score": 1947
          },
          {
            "rank": 2,
            "name": "Claude Fable 5.2 (xHigh)",
            "provider": "Anthropic",
            "modelId": "claude-fable-5.2",
            "score": 1929
          },
          {
            "rank": 3,
            "name": "Claude Sonnet 5.5 (xHigh)",
            "provider": "Anthropic",
            "modelId": "claude-sonnet-5.5-xhigh",
            "score": 1895
          },
          {
            "rank": 4,
            "name": "Qwen4-Max (xHigh)",
            "provider": "Alibaba",
            "modelId": "qwen4-max",
            "score": 1885
          },
          {
            "rank": 5,
            "name": "Gemini 4 Neon (High)",
            "provider": "Google",
            "modelId": "gemini-4-neon",
            "score": 1867
          },
          {
            "rank": 6,
            "name": "GPT-6.2 Sol (Max)",
            "provider": "OpenAI",
            "modelId": "gpt-6.2-sol",
            "score": 1860
          },
          {
            "rank": 7,
            "name": "Gemini 4 Carbon (High)",
            "provider": "Google",
            "modelId": "gemini-4-carbon",
            "score": 1857
          },
          {
            "rank": 8,
            "name": "GPT-6 Astra (Max)",
            "provider": "OpenAI",
            "modelId": "gpt-6-astra",
            "score": 1850
          },
          {
            "rank": 9,
            "name": "Claude Fable 5.1 (Max)",
            "provider": "Anthropic",
            "modelId": "claude-fable-5.1",
            "score": 1847
          },
          {
            "rank": 10,
            "name": "GPT-6.2 Astra (Max)",
            "provider": "OpenAI",
            "modelId": "gpt-6.2-astra",
            "score": 1840
          },
          {
            "rank": 11,
            "name": "GPT-6.1 Sol (Max)",
            "provider": "OpenAI",
            "modelId": "gpt-6.1-sol",
            "score": 1833
          },
          {
            "rank": 12,
            "name": "Claude Sonnet 5.5 (High)",
            "provider": "Anthropic",
            "modelId": "claude-sonnet-5.5-high",
            "score": 1826
          },
          {
            "rank": 13,
            "name": "Muse Wonder Full (Max)",
            "provider": "Meta",
            "modelId": "muse-wonder-full",
            "score": 1799
          },
          {
            "rank": 14,
            "name": "Gemini 4 Hydrogen (High)",
            "provider": "Google",
            "modelId": "gemini-4-hydrogen",
            "score": 1787
          },
          {
            "rank": 15,
            "name": "Gemini 4 Argon (High)",
            "provider": "Google",
            "modelId": "gemini-4-argon",
            "score": 1771
          }
        ],
        "notes": [
          "本次在官方榜单核对了前 15 名顺序、票数及公开摘要可读的第 1、2、3、5、6、12、15 名得分。其余分数保留原始导入值，完整游戏分数表在本次访问中受限。"
        ],
        "module": "Arena 前端榜",
        "role": "任务子榜",
        "parentBoard": "webdev-overall",
        "carriedForward": {
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        }
      },
      {
        "id": "webdev-html",
        "category": "frontend",
        "title": "HTML",
        "label": "LMArena WebDev HTML",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/code/webdev/html",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/webdev/latest"
        },
        "officialDate": "2026-11-23",
        "coverage": "官方可见前 15 名，非全榜",
        "method": "WebDev 的 HTML 子榜。官方页标注 213,902 票。与游戏子榜、总榜的名次不可直接比较得分差并加总。",
        "rows": [
          {
            "rank": 1,
            "name": "GPT-6.2 Astra (Max)",
            "provider": "OpenAI",
            "score": 1851,
            "ci": "1808–1893",
            "extra": "331 票",
            "modelId": "gpt-6.2-astra"
          },
          {
            "rank": 2,
            "name": "GPT-6.2 Sol (Max)",
            "provider": "OpenAI",
            "score": 1847,
            "ci": "1810–1885",
            "extra": "371 票",
            "modelId": "gpt-6.2-sol"
          },
          {
            "rank": 3,
            "name": "Gemini 4 Neon (High)",
            "provider": "Google",
            "score": 1806,
            "ci": "1771–1841",
            "extra": "397 票",
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 4,
            "name": "GPT-6.1 Sol (Max)",
            "provider": "OpenAI",
            "score": 1797,
            "ci": "1775–1819",
            "extra": "1,125 票",
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 5,
            "name": "GPT-6 Astra (Max)",
            "provider": "OpenAI",
            "score": 1794,
            "ci": "1776–1813",
            "extra": "1,765 票",
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 6,
            "name": "Claude Fable 5.2 (xHigh)",
            "provider": "Anthropic",
            "score": 1779,
            "ci": "1744–1814",
            "extra": "381 票",
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 7,
            "name": "Gemini 4 Carbon (High)",
            "provider": "Google",
            "score": 1770,
            "ci": "1718–1823",
            "extra": "215 票",
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 8,
            "name": "Claude Opus 5.5 (Max)",
            "provider": "Anthropic",
            "score": 1766,
            "ci": "1729–1803",
            "extra": "326 票",
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 9,
            "name": "Claude Sonnet 5.5 (xHigh)",
            "provider": "Anthropic",
            "score": 1761,
            "ci": "1736–1785",
            "extra": "903 票",
            "modelId": "claude-sonnet-5.5-xhigh"
          },
          {
            "rank": 10,
            "name": "Qwen4-Max (xHigh)",
            "provider": "Alibaba",
            "score": 1753,
            "ci": "1716–1791",
            "extra": "328 票",
            "modelId": "qwen4-max"
          },
          {
            "rank": 11,
            "name": "GPT-6.1 Terra (Max)",
            "provider": "OpenAI",
            "score": 1733,
            "ci": "1711–1756",
            "extra": "904 票",
            "modelId": "gpt-6.1-terra"
          },
          {
            "rank": 12,
            "name": "Gemini 4 Hydrogen (High)",
            "provider": "Google",
            "score": 1720,
            "ci": "1681–1759",
            "extra": "273 票",
            "modelId": "gemini-4-hydrogen"
          },
          {
            "rank": 13,
            "name": "Muse Wonder Full (Max)",
            "provider": "Meta",
            "score": 1718,
            "ci": "1676–1759",
            "extra": "253 票",
            "modelId": "muse-wonder-full"
          },
          {
            "rank": 14,
            "name": "Claude Sonnet 5.5 (High)",
            "provider": "Anthropic",
            "score": 1709,
            "ci": "1690–1728",
            "extra": "1,355 票",
            "modelId": "claude-sonnet-5.5-high"
          },
          {
            "rank": 15,
            "name": "Claude Fable 5.1 (Max)",
            "provider": "Anthropic",
            "score": 1686,
            "ci": "1667–1705",
            "extra": "1,276 票",
            "modelId": "claude-fable-5.1"
          }
        ],
        "notes": [
          "区间与单模型票数来自 Arena 官方数据集。"
        ],
        "module": "Arena 前端榜",
        "role": "任务子榜",
        "parentBoard": "webdev-overall",
        "carriedForward": {
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序已经变化及部分分数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        }
      },
      {
        "id": "webdev-react",
        "category": "frontend",
        "title": "React",
        "label": "Arena · React",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/code/webdev/react",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/webdev/latest"
        },
        "officialDate": "2026-11-23",
        "coverage": "官方前 15 名（官方数据集 146 条，网页 685,862 票）",
        "method": "WebDev 针对 React 应用的盲选子榜。 名次、得分及置信区间取自 Arena 官方数据集，得分四舍五入为整数。",
        "rows": [
          {
            "rank": 1,
            "name": "Claude Fable 5.2 (xHigh)",
            "provider": "Anthropic",
            "score": 1883,
            "ci": "1862–1904",
            "extra": "1,315 票",
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 2,
            "name": "Claude Opus 5.5 (Max)",
            "provider": "Anthropic",
            "score": 1873,
            "ci": "1860–1887",
            "extra": "3,445 票",
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 3,
            "name": "Claude Sonnet 5.5 (xHigh)",
            "provider": "Anthropic",
            "score": 1819,
            "ci": "1808–1830",
            "extra": "4,463 票",
            "modelId": "claude-sonnet-5.5-xhigh"
          },
          {
            "rank": 4,
            "name": "Gemini 4 Carbon (High)",
            "provider": "Google",
            "score": 1793,
            "ci": "1775–1811",
            "extra": "1,528 票",
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 5,
            "name": "Gemini 4 Neon (High)",
            "provider": "Google",
            "score": 1788,
            "ci": "1770–1805",
            "extra": "1,451 票",
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 6,
            "name": "Claude Fable 5.1 (Max)",
            "provider": "Anthropic",
            "score": 1788,
            "ci": "1778–1797",
            "extra": "7,140 票",
            "modelId": "claude-fable-5.1"
          },
          {
            "rank": 7,
            "name": "Qwen4-Max (xHigh)",
            "provider": "Alibaba",
            "score": 1786,
            "ci": "1765–1807",
            "extra": "1,024 票",
            "modelId": "qwen4-max"
          },
          {
            "rank": 8,
            "name": "GPT-6 Astra (Max)",
            "provider": "OpenAI",
            "score": 1775,
            "ci": "1765–1785",
            "extra": "5,779 票",
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 9,
            "name": "GPT-6.2 Astra (Max)",
            "provider": "OpenAI",
            "score": 1762,
            "ci": "1744–1781",
            "extra": "1,328 票",
            "modelId": "gpt-6.2-astra"
          },
          {
            "rank": 10,
            "name": "GPT-6.2 Sol (Max)",
            "provider": "OpenAI",
            "score": 1762,
            "ci": "1744–1779",
            "extra": "1,439 票",
            "modelId": "gpt-6.2-sol"
          },
          {
            "rank": 11,
            "name": "GPT-6.1 Sol (Max)",
            "provider": "OpenAI",
            "score": 1751,
            "ci": "1740–1762",
            "extra": "4,204 票",
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 12,
            "name": "Claude Sonnet 5.5 (High)",
            "provider": "Anthropic",
            "score": 1751,
            "ci": "1741–1760",
            "extra": "5,869 票",
            "modelId": "claude-sonnet-5.5-high"
          },
          {
            "rank": 13,
            "name": "Muse Wonder Full (Max)",
            "provider": "Meta",
            "score": 1742,
            "ci": "1723–1761",
            "extra": "1,265 票",
            "modelId": "muse-wonder-full"
          },
          {
            "rank": 14,
            "name": "Gemini 4 Hydrogen (High)",
            "provider": "Google",
            "score": 1723,
            "ci": "1705–1741",
            "extra": "1,314 票",
            "modelId": "gemini-4-hydrogen"
          },
          {
            "rank": 15,
            "name": "Claude Opus 5 (Max)",
            "provider": "Anthropic",
            "score": 1713,
            "ci": "1706–1721",
            "extra": "12,585 票",
            "modelId": "claude-opus-5"
          }
        ],
        "module": "Arena 前端榜",
        "role": "任务子榜",
        "parentBoard": "webdev-overall",
        "carriedForward": {
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序及榜首分数已经变化，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        }
      },
      {
        "id": "arena-image-webdev",
        "category": "frontend",
        "title": "截图转前端",
        "label": "Arena · 截图转前端",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/code/image-to-webdev",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/webdev/latest"
        },
        "officialDate": "2026-11-20",
        "coverage": "官方前 15 名（官方数据集 69 条，网页 218,511 票）",
        "method": "按输入截图生成 Web 界面，用户比较生成结果。 名次、得分及置信区间取自 Arena 官方数据集，得分四舍五入为整数。",
        "rows": [
          {
            "rank": 1,
            "name": "Claude Opus 5.5 (Max)",
            "provider": "Anthropic",
            "score": 1758,
            "ci": "1740–1777",
            "extra": "1,421 票",
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 2,
            "name": "Claude Sonnet 5.5 (xHigh)",
            "provider": "Anthropic",
            "score": 1746,
            "ci": "1733–1760",
            "extra": "2,630 票",
            "modelId": "claude-sonnet-5.5-xhigh"
          },
          {
            "rank": 3,
            "name": "Claude Fable 5.1 (Max)",
            "provider": "Anthropic",
            "score": 1723,
            "ci": "1711–1734",
            "extra": "3,741 票",
            "modelId": "claude-fable-5.1"
          },
          {
            "rank": 4,
            "name": "GPT-6 Astra (Max)",
            "provider": "OpenAI",
            "score": 1719,
            "ci": "1708–1729",
            "extra": "4,253 票",
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 5,
            "name": "GPT-6.1 Sol (Max)",
            "provider": "OpenAI",
            "score": 1695,
            "ci": "1682–1707",
            "extra": "3,043 票",
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 6,
            "name": "Qwen4-Max (xHigh)",
            "provider": "Alibaba",
            "score": 1675,
            "ci": "1659–1691",
            "extra": "1,488 票",
            "modelId": "qwen4-max"
          },
          {
            "rank": 7,
            "name": "GPT-6.1 Terra (Max)",
            "provider": "OpenAI",
            "score": 1674,
            "ci": "1654–1694",
            "extra": "1,020 票",
            "modelId": "gpt-6.1-terra"
          },
          {
            "rank": 8,
            "name": "Claude Opus 5 (Max)",
            "provider": "Anthropic",
            "score": 1664,
            "ci": "1654–1674",
            "extra": "5,015 票",
            "modelId": "claude-opus-5"
          },
          {
            "rank": 9,
            "name": "GPT-6 Sol (Max)",
            "provider": "OpenAI",
            "score": 1659,
            "ci": "1649–1669",
            "extra": "4,050 票",
            "modelId": "gpt-6-sol"
          },
          {
            "rank": 10,
            "name": "Qwen3.8-Max (0902)",
            "provider": "Alibaba",
            "score": 1639,
            "ci": "1620–1658",
            "extra": "1,079 票",
            "modelId": "qwen3.8-max-0902"
          },
          {
            "rank": 11,
            "name": "Muse Spark 1.3 (Max)",
            "provider": "Meta",
            "score": 1636,
            "ci": "1627–1644",
            "extra": "6,850 票",
            "modelId": "muse-spark-1.3"
          },
          {
            "rank": 12,
            "name": "Claude Fable 5 (High)",
            "provider": "Anthropic",
            "score": 1620,
            "ci": "1611–1629",
            "extra": "6,100 票",
            "modelId": "claude-fable-5"
          },
          {
            "rank": 13,
            "name": "Hy4",
            "provider": "Tencent",
            "score": 1619,
            "ci": "1603–1634",
            "extra": "1,495 票",
            "modelId": "hy4"
          },
          {
            "rank": 14,
            "name": "Qwen3.8-Max",
            "provider": "Alibaba",
            "score": 1615,
            "ci": "1605–1626",
            "extra": "4,018 票",
            "modelId": "qwen3.8-max"
          },
          {
            "rank": 15,
            "name": "DeepSeek-V4.1-Flash-20260910 (Max)",
            "provider": "DeepSeek",
            "score": 1612,
            "ci": "1589–1635",
            "extra": "721 票",
            "modelId": "deepseek-v4.1-flash-20260910"
          }
        ],
        "notes": [
          "官网显示 2026-11-20，官方数据集记录的发布日期为 2026-11-19。"
        ],
        "module": "Arena 前端榜",
        "role": "独立评测",
        "carriedForward": {
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-20 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        }
      },
      {
        "id": "designarena-agentic",
        "category": "frontend",
        "title": "DesignArena 代理任务综合",
        "label": "DesignArena Overall Agentic",
        "source": {
          "name": "DesignArena",
          "url": "https://www.designarena.ai/leaderboard?section=overall-agentic&tab=overall"
        },
        "officialDate": "2026-11-29 03:18 JST",
        "coverage": "官方可见前 15 名，非全榜",
        "method": "代理任务综合：Frontend Web App、Full Stack、Agentic Game Dev、Godot、React Native、Android、Slides、Spreadsheet。编程代理在多文件与工具调用中完成，按真实用户偏好汇总为 Bradley-Terry Elo（起点 1200）。表中胜率旁的 ± 为官方标注的标准误差，不是 Elo 分本身的 95% 置信区间。",
        "rows": [
          {
            "rank": 1,
            "name": "Claude Opus 5.5 (high)",
            "provider": "Anthropic",
            "score": 1454,
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 2,
            "name": "GPT-6 Astra (max)",
            "provider": "OpenAI",
            "score": 1407,
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 3,
            "name": "Claude Fable 5.2",
            "provider": "Anthropic",
            "score": 1377,
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 4,
            "name": "GPT-6.1 Sol (max)",
            "provider": "OpenAI",
            "score": 1372,
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 5,
            "name": "Qwen4-Max",
            "provider": "Alibaba",
            "score": 1365,
            "modelId": "qwen4-max"
          },
          {
            "rank": 6,
            "name": "Claude Fable 5.1",
            "provider": "Anthropic",
            "score": 1345,
            "modelId": "claude-fable-5.1"
          },
          {
            "rank": 7,
            "name": "Gemini 4 Neon",
            "provider": "Google",
            "score": 1323,
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 8,
            "name": "GPT-6.2 Astra (max)",
            "provider": "OpenAI",
            "score": 1323,
            "modelId": "gpt-6.2-astra"
          },
          {
            "rank": 9,
            "name": "Inkling 2 Small",
            "provider": "Thinking Machines",
            "score": 1319,
            "modelId": "inkling-2-small"
          },
          {
            "rank": 10,
            "name": "Gemini 4 Carbon",
            "provider": "Google",
            "score": 1315,
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 11,
            "name": "Kimi K3.1 Pro",
            "provider": "Moonshot",
            "score": 1305,
            "modelId": "kimi-k3.1-pro"
          },
          {
            "rank": 12,
            "name": "Qwen3.8 Max",
            "provider": "Alibaba",
            "score": 1303,
            "modelId": "qwen3.8-max"
          },
          {
            "rank": 13,
            "name": "Claude Sonnet 5.5",
            "provider": "Anthropic",
            "score": 1301,
            "modelId": "claude-sonnet-5.5"
          },
          {
            "rank": 14,
            "name": "DeepSeek-V4.1-Flash (1017)",
            "provider": "DeepSeek",
            "score": 1296,
            "modelId": "deepseek-v4.1-flash"
          },
          {
            "rank": 15,
            "name": "GPT-6.2 Sol",
            "provider": "OpenAI",
            "score": 1287,
            "modelId": "gpt-6.2-sol"
          }
        ],
        "module": "设计与交付专项",
        "role": "跨任务综合榜",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "da-overall",
        "category": "frontend",
        "title": "单轮 HTML 综合",
        "label": "DesignArena · Overall HTML",
        "source": {
          "name": "DesignArena",
          "url": "https://www.designarena.ai/leaderboard?board=code&section=overall"
        },
        "officialDate": "2026-11-29 03:18 JST",
        "coverage": "收录官方榜单 15 条",
        "method": "单轮 HTML 任务综合榜，覆盖网站、游戏和其他代码生成的视觉设计。 公开榜按用户偏好用 Bradley–Terry 模型计算 Elo。",
        "rows": [
          {
            "rank": 1,
            "name": "GPT-6.2 Sol",
            "provider": "OpenAI",
            "score": 1462,
            "modelId": "gpt-6.2-sol"
          },
          {
            "rank": 2,
            "name": "Claude Fable 5.2",
            "provider": "Anthropic",
            "score": 1458,
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 3,
            "name": "GPT-6 Astra (xhigh)",
            "provider": "OpenAI",
            "score": 1449,
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 4,
            "name": "GPT-6.2 Astra",
            "provider": "OpenAI",
            "score": 1448,
            "modelId": "gpt-6.2-astra"
          },
          {
            "rank": 5,
            "name": "Muse Wonder (max)",
            "provider": "Meta",
            "score": 1445,
            "modelId": "muse-wonder"
          },
          {
            "rank": 6,
            "name": "Claude Opus 5.5",
            "provider": "Anthropic",
            "score": 1443,
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 7,
            "name": "Inkling 2 Small",
            "provider": "Thinking Machines",
            "score": 1437,
            "modelId": "inkling-2-small"
          },
          {
            "rank": 8,
            "name": "Gemini 4 Carbon",
            "provider": "Google",
            "score": 1433,
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 9,
            "name": "Gemini 4 Neon",
            "provider": "Google",
            "score": 1429,
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 10,
            "name": "Claude Sonnet 5.5",
            "provider": "Anthropic",
            "score": 1417,
            "modelId": "claude-sonnet-5.5"
          },
          {
            "rank": 11,
            "name": "GPT-6.1 Sol",
            "provider": "OpenAI",
            "score": 1413,
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 12,
            "name": "Kimi K3",
            "provider": "Moonshot",
            "score": 1406,
            "modelId": "kimi-k3"
          },
          {
            "rank": 13,
            "name": "Muse Spark 1.3 Max",
            "provider": "Meta",
            "score": 1404,
            "modelId": "muse-spark-1.3"
          },
          {
            "rank": 14,
            "name": "Kimi K3.1 Pro",
            "provider": "Moonshot",
            "score": 1401,
            "modelId": "kimi-k3.1-pro"
          },
          {
            "rank": 15,
            "name": "Muse Ember",
            "provider": "Meta",
            "score": 1399,
            "modelId": "muse-ember"
          }
        ],
        "module": "设计与交付专项",
        "role": "单轮任务综合榜",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "da-front",
        "category": "frontend",
        "title": "代理式网站设计",
        "label": "DesignArena · Frontend Web App",
        "source": {
          "name": "DesignArena",
          "url": "https://www.designarena.ai/leaderboard?board=webapps&section=website"
        },
        "officialDate": "2026-11-29 03:17 JST",
        "coverage": "收录官方榜单 15 条",
        "method": "单独评测编码代理制作网站前端的表现。 公开榜按用户偏好用 Bradley–Terry 模型计算 Elo。",
        "rows": [
          {
            "rank": 1,
            "name": "Claude Opus 5.5",
            "provider": "Anthropic",
            "score": 1312,
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 2,
            "name": "Gemini 4 Argon",
            "provider": "Google",
            "score": 1295,
            "modelId": "gemini-4-argon"
          },
          {
            "rank": 3,
            "name": "GPT-6 Astra (xhigh)",
            "provider": "OpenAI",
            "score": 1291,
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 4,
            "name": "Claude Sonnet 5.5",
            "provider": "Anthropic",
            "score": 1286,
            "modelId": "claude-sonnet-5.5"
          },
          {
            "rank": 5,
            "name": "Claude Fable 5.1",
            "provider": "Anthropic",
            "score": 1286,
            "modelId": "claude-fable-5.1"
          },
          {
            "rank": 6,
            "name": "Kimi K3",
            "provider": "Moonshot",
            "score": 1262,
            "modelId": "kimi-k3"
          },
          {
            "rank": 7,
            "name": "Muse Spark 1.3 (xhigh)",
            "provider": "Meta",
            "score": 1260,
            "modelId": "muse-spark-1.3"
          },
          {
            "rank": 8,
            "name": "GPT-6.1 Sol",
            "provider": "OpenAI",
            "score": 1256,
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 9,
            "name": "Claude Opus 5",
            "provider": "Anthropic",
            "score": 1236,
            "modelId": "claude-opus-5"
          },
          {
            "rank": 10,
            "name": "Claude Fable 5",
            "provider": "Anthropic",
            "score": 1235,
            "modelId": "claude-fable-5"
          },
          {
            "rank": 11,
            "name": "Grok 4.6",
            "provider": "xAI",
            "score": 1215,
            "modelId": "grok-4.6"
          },
          {
            "rank": 12,
            "name": "GPT-5.6 Sol (xhigh)",
            "provider": "OpenAI",
            "score": 1214,
            "modelId": "gpt-5.6-sol"
          },
          {
            "rank": 13,
            "name": "Muse Spark 1.2",
            "provider": "Meta",
            "score": 1208,
            "modelId": "muse-spark-1.2"
          },
          {
            "rank": 14,
            "name": "Claude Sonnet 5",
            "provider": "Anthropic",
            "score": 1203,
            "modelId": "claude-sonnet-5"
          },
          {
            "rank": 15,
            "name": "Claude Opus 4.8",
            "provider": "Anthropic",
            "score": 1198,
            "modelId": "claude-opus-4.8"
          }
        ],
        "module": "设计与交付专项",
        "role": "独立评测",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "contra-fdb",
        "category": "frontend",
        "title": "真实网站设计",
        "label": "Contra Labs · Frontier Design Benchmark",
        "source": {
          "name": "Contra Labs × BenchFlow",
          "url": "https://contralabs.com/frontierdesign/leaderboard"
        },
        "officialDate": "2026-11",
        "coverage": "收录全部 23 个模型，另有 1 个人类基准",
        "method": "40 名专业设计师针对 33 个真实委托网站完成 4,821 次盲选，按 Bradley-Terry Elo 排名。",
        "rows": [
          {
            "rank": 1,
            "name": "Gestalt (stealth)",
            "provider": "未披露",
            "score": 1941,
            "modelId": "gestalt-stealth",
            "extra": "胜率 90%，95% 胜率区间 87–92%"
          },
          {
            "rank": 2,
            "name": "GPT-6.2 Astra",
            "provider": "OpenAI",
            "score": 1757,
            "modelId": "gpt-6.2-astra",
            "extra": "胜率 78%，95% 胜率区间 70–85%"
          },
          {
            "rank": 4,
            "name": "Claude Fable 5.2",
            "provider": "Anthropic",
            "score": 1718,
            "modelId": "claude-fable-5.2",
            "extra": "胜率 74%，95% 胜率区间 71–77%"
          },
          {
            "rank": 5,
            "name": "Claude Opus 5.5",
            "provider": "Anthropic",
            "score": 1693,
            "modelId": "claude-opus-5.5",
            "extra": "胜率 73%，95% 胜率区间 69–76%"
          },
          {
            "rank": 6,
            "name": "GPT-6.1 Sol",
            "provider": "OpenAI",
            "score": 1687,
            "modelId": "gpt-6.1-sol",
            "extra": "胜率 72%，95% 胜率区间 69–76%"
          },
          {
            "rank": 7,
            "name": "Kimi K3.1 Pro",
            "provider": "Moonshot",
            "score": 1667,
            "modelId": "kimi-k3.1-pro",
            "extra": "胜率 71%，95% 胜率区间 67–74%"
          },
          {
            "rank": 8,
            "name": "Claude Sonnet 5.5",
            "provider": "Anthropic",
            "score": 1666,
            "modelId": "claude-sonnet-5.5",
            "extra": "胜率 69%，95% 胜率区间 64–73%"
          },
          {
            "rank": 9,
            "name": "GPT-6 Astra",
            "provider": "OpenAI",
            "score": 1651,
            "modelId": "gpt-6-astra",
            "extra": "胜率 67%，95% 胜率区间 63–71%"
          },
          {
            "rank": 10,
            "name": "GPT-6.2 Sol",
            "provider": "OpenAI",
            "score": 1596,
            "modelId": "gpt-6.2-sol",
            "extra": "胜率 64%，95% 胜率区间 56–70%"
          },
          {
            "rank": 11,
            "name": "Tencent Hy4",
            "provider": "Tencent",
            "score": 1497,
            "modelId": "hy4",
            "extra": "胜率 54%，95% 胜率区间 48–61%"
          },
          {
            "rank": 12,
            "name": "MiniMax M3.1 Flash",
            "provider": "MiniMax",
            "score": 1465,
            "modelId": "minimax-m3.1-flash",
            "extra": "胜率 45%，95% 胜率区间 39–51%"
          },
          {
            "rank": 13,
            "name": "Gemini 4 Neon",
            "provider": "Google",
            "score": 1447,
            "modelId": "gemini-4-neon",
            "extra": "胜率 41%，95% 胜率区间 34–48%"
          },
          {
            "rank": 14,
            "name": "Qwen3.8 Max",
            "provider": "Alibaba",
            "score": 1435,
            "modelId": "qwen3.8-max",
            "extra": "胜率 38%，95% 胜率区间 34–42%"
          },
          {
            "rank": 15,
            "name": "Tencent Hy4 Flash",
            "provider": "Tencent",
            "score": 1426,
            "modelId": "hy4-flash",
            "extra": "胜率 40%，95% 胜率区间 34–46%"
          },
          {
            "rank": 16,
            "name": "Kimi K3",
            "provider": "Moonshot",
            "score": 1414,
            "modelId": "kimi-k3",
            "extra": "胜率 39%，95% 胜率区间 35–44%"
          },
          {
            "rank": 17,
            "name": "GLM-5.3 Prime",
            "provider": "Z.ai",
            "score": 1404,
            "modelId": "glm-5.3-prime",
            "extra": "胜率 41%，95% 胜率区间 37–45%"
          },
          {
            "rank": 18,
            "name": "Gemini 4 Carbon",
            "provider": "Google",
            "score": 1343,
            "modelId": "gemini-4-carbon",
            "extra": "胜率 32%，95% 胜率区间 28–35%"
          },
          {
            "rank": 19,
            "name": "Muse Spark 1.3",
            "provider": "Meta",
            "score": 1326,
            "modelId": "muse-spark-1.3",
            "extra": "胜率 30%，95% 胜率区间 26–34%"
          },
          {
            "rank": 20,
            "name": "Gemini 4 Hydrogen",
            "provider": "Google",
            "score": 1303,
            "modelId": "gemini-4-hydrogen",
            "extra": "胜率 24%，95% 胜率区间 17–32%"
          },
          {
            "rank": 21,
            "name": "Muse Wonder",
            "provider": "Meta",
            "score": 1249,
            "modelId": "muse-wonder",
            "extra": "胜率 22%，95% 胜率区间 18–26%"
          },
          {
            "rank": 22,
            "name": "Grok 4.7",
            "provider": "xAI",
            "score": 1242,
            "modelId": "grok-4.7",
            "extra": "胜率 23%，95% 胜率区间 19–26%"
          },
          {
            "rank": 23,
            "name": "Gemini 4 Argon",
            "provider": "Google",
            "score": 1217,
            "modelId": "gemini-4-argon",
            "extra": "胜率 20%，95% 胜率区间 17–24%"
          },
          {
            "rank": 24,
            "name": "DeepSeek V4 Pro",
            "provider": "DeepSeek",
            "score": 1107,
            "modelId": "deepseek-v4-pro",
            "extra": "胜率 11%，95% 胜率区间 8–14%"
          }
        ],
        "notes": [
          "人类设计师基准为官方第 3 名，Elo 1,735。模型名次沿用官方原位。",
          "榜首按官方名称记为 Gestalt (stealth)，其提供商未公开。"
        ],
        "module": "设计与交付专项",
        "role": "独立评测",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "asage-designbench",
        "category": "design",
        "title": "品牌与平面设计",
        "label": "Asage-DesignBench · 专业设计",
        "source": {
          "name": "Asage",
          "url": "https://www.asage.ai/research/designbench/"
        },
        "officialDate": "2026-10",
        "coverage": "官方总体榜全部 5 条",
        "method": "10 名品牌与平面设计师双盲比较 50 份真实设计简报，覆盖品牌标识、字体、海报广告、包装与信息图。采用官方总体 Elo 和 95% 区间。",
        "rows": [
          {
            "rank": 1,
            "name": "GPT Image 2",
            "provider": "OpenAI",
            "score": 1163,
            "rankRange": "1–1",
            "ci": "1133–1190",
            "extra": "胜率 72%，590 次评审",
            "modelId": "gpt-image-2"
          },
          {
            "rank": 2,
            "name": "Nano Banana 2 Pro",
            "provider": "Google",
            "score": 1041,
            "rankRange": "2–2",
            "ci": "1016–1065",
            "extra": "胜率 56%，596 次评审",
            "modelId": "nano-banana-2-pro"
          },
          {
            "rank": 3,
            "name": "Grok Imagine",
            "provider": "xAI",
            "score": 980,
            "rankRange": "3–4",
            "ci": "956–1005",
            "extra": "胜率 47%，596 次评审",
            "modelId": "grok-imagine"
          },
          {
            "rank": 4,
            "name": "MAI-2.5",
            "provider": "Microsoft",
            "score": 963,
            "rankRange": "3–4",
            "ci": "937–987",
            "extra": "胜率 45%，585 次评审",
            "modelId": "mai-image-2.5"
          },
          {
            "rank": 5,
            "name": "Krea 2 Large",
            "provider": "Krea",
            "score": 854,
            "rankRange": "5–5",
            "ci": "828–881",
            "extra": "胜率 30%，593 次评审",
            "modelId": "krea-2-large"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "openart-graphic-design-image",
        "category": "design",
        "title": "平面设计偏好",
        "label": "OpenArt Arena · 平面设计偏好",
        "source": {
          "name": "OpenArt Arena",
          "url": "https://openart.ai/arena/leaderboard#board-graphic-design-image"
        },
        "coverage": "官方榜单全部 7 条",
        "method": "创作者与行业专家按该使用场景作两两偏好评审，采用 OpenArt Arena 公布的分数。",
        "rows": [
          {
            "rank": 1,
            "name": "GPT Image 2",
            "provider": "OpenAI",
            "score": 1051,
            "modelId": "gpt-image-2"
          },
          {
            "rank": 2,
            "name": "Grok Imagine 2.0",
            "provider": "xAI",
            "score": 1000,
            "modelId": "grok-imagine-2.0"
          },
          {
            "rank": 3,
            "name": "Seedream 5.0 Pro",
            "provider": "ByteDance",
            "score": 975,
            "modelId": "seedream-5.0-pro"
          },
          {
            "rank": 4,
            "name": "Nano Banana Pro",
            "provider": "Google",
            "score": 952,
            "modelId": "nano-banana-pro"
          },
          {
            "rank": 5,
            "name": "Nano Banana 2",
            "provider": "Google",
            "score": 952,
            "modelId": "nano-banana-2"
          },
          {
            "rank": 6,
            "name": "Qwen Image 3.0",
            "provider": "Alibaba",
            "score": 936,
            "modelId": "qwen-image-3.0"
          },
          {
            "rank": 7,
            "name": "Flux.2 Pro",
            "provider": "Black Forest Labs",
            "score": 901,
            "modelId": "flux.2-pro"
          }
        ],
        "sourceVersion": "v1.0",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "da-svg",
        "category": "design",
        "title": "SVG 图形",
        "label": "DesignArena · SVG",
        "source": {
          "name": "DesignArena",
          "url": "https://www.designarena.ai/leaderboard/svgs"
        },
        "officialDate": "2026-11-29 03:16 JST",
        "coverage": "收录官方榜单 15 条",
        "method": "比较模型按提示生成的 SVG 图形。 公开榜按用户偏好用 Bradley–Terry 模型计算 Elo。",
        "rows": [
          {
            "rank": 1,
            "name": "Arrow 2 Telos",
            "provider": "QuiverAI",
            "score": 1537,
            "modelId": "arrow-2-telos"
          },
          {
            "rank": 2,
            "name": "GPT-6 Astra (xhigh)",
            "provider": "OpenAI",
            "score": 1467,
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 3,
            "name": "Gemini 4 Carbon",
            "provider": "Google",
            "score": 1460,
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 4,
            "name": "Arrow 2",
            "provider": "QuiverAI",
            "score": 1417,
            "modelId": "arrow-2"
          },
          {
            "rank": 5,
            "name": "GPT-6.1 Sol",
            "provider": "OpenAI",
            "score": 1405,
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 6,
            "name": "Gemini 4 Argon",
            "provider": "Google",
            "score": 1390,
            "modelId": "gemini-4-argon"
          },
          {
            "rank": 7,
            "name": "Kimi K3.1 Pro",
            "provider": "Moonshot",
            "score": 1371,
            "modelId": "kimi-k3.1-pro"
          },
          {
            "rank": 8,
            "name": "Claude Opus 5.5",
            "provider": "Anthropic",
            "score": 1370,
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 9,
            "name": "GPT-6.1 Terra",
            "provider": "OpenAI",
            "score": 1363,
            "modelId": "gpt-6.1-terra"
          },
          {
            "rank": 10,
            "name": "Muse Spark 1.3 Max",
            "provider": "Meta",
            "score": 1358,
            "modelId": "muse-spark-1.3"
          },
          {
            "rank": 11,
            "name": "GPT-5.6 Sol (xhigh)",
            "provider": "OpenAI",
            "score": 1356,
            "modelId": "gpt-5.6-sol"
          },
          {
            "rank": 12,
            "name": "Claude Opus 5",
            "provider": "Anthropic",
            "score": 1355,
            "modelId": "claude-opus-5"
          },
          {
            "rank": 13,
            "name": "Kimi K3",
            "provider": "Moonshot",
            "score": 1350,
            "modelId": "kimi-k3"
          },
          {
            "rank": 14,
            "name": "Ideogram Vector",
            "provider": "Ideogram",
            "score": 1350,
            "modelId": "ideogram-vector"
          },
          {
            "rank": 15,
            "name": "GPT-6 Sol",
            "provider": "OpenAI",
            "score": 1348,
            "modelId": "gpt-6-sol"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "da-slides",
        "category": "design",
        "title": "演示文稿",
        "label": "DesignArena · Proprietary Harness Slides",
        "source": {
          "name": "DesignArena",
          "url": "https://www.designarena.ai/leaderboard/slides"
        },
        "officialDate": "2026-11-29 03:15 JST",
        "coverage": "收录官方榜单 13 条",
        "method": "比较完整产品或代理生成的演示文稿，包括各自的工具和运行环境。 公开榜按用户偏好用 Bradley–Terry 模型计算 Elo。",
        "rows": [
          {
            "rank": 1,
            "name": "Playyy",
            "provider": "Playyy",
            "score": 1301,
            "modelId": "playyy"
          },
          {
            "rank": 2,
            "name": "Claude Opus 5.5 Claude Code",
            "provider": "Anthropic",
            "score": 1292,
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 3,
            "name": "Gamma 5",
            "provider": "Gamma",
            "score": 1257,
            "modelId": "gamma-5"
          },
          {
            "rank": 4,
            "name": "Moda",
            "provider": "Moda",
            "score": 1252,
            "modelId": "moda"
          },
          {
            "rank": 5,
            "name": "Replit",
            "provider": "Replit",
            "score": 1238,
            "modelId": "replit"
          },
          {
            "rank": 6,
            "name": "Manus 1.6",
            "provider": "Manus",
            "score": 1220,
            "modelId": "manus-1.6"
          },
          {
            "rank": 7,
            "name": "Claude Opus 4.6 PPTX",
            "provider": "Anthropic",
            "score": 1195,
            "modelId": "claude-opus-4.6"
          },
          {
            "rank": 8,
            "name": "Claude Sonnet 4.6 PPTX",
            "provider": "Anthropic",
            "score": 1180,
            "modelId": "claude-sonnet-4.6"
          },
          {
            "rank": 9,
            "name": "Gamma",
            "provider": "Gamma",
            "score": 1157,
            "modelId": "gamma"
          },
          {
            "rank": 10,
            "name": "Ultramarine",
            "provider": "Ultramarine",
            "score": 1151,
            "modelId": "ultramarine"
          },
          {
            "rank": 11,
            "name": "Snapdeck",
            "provider": "Snapdeck",
            "score": 1078,
            "modelId": "snapdeck"
          },
          {
            "rank": 12,
            "name": "Alai",
            "provider": "Alai",
            "score": 1010,
            "modelId": "alai"
          },
          {
            "rank": 13,
            "name": "SlidesGPT",
            "provider": "SlidesGPT",
            "score": 1002,
            "modelId": "slidesgpt"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "webdev-3d",
        "category": "3d",
        "title": "网页 3D 应用",
        "label": "Arena 3D · WebDev",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/code/webdev/3d",
          "detail": "https://arena.ai/blog/introducing-the-arena-3d-leaderboard"
        },
        "coverage": "收录官方前 15 名",
        "method": "筛选 Code Arena 中用户明确要求生成 3D 内容的任务，覆盖网页、游戏、交互世界和模拟。用户盲选两个成品，Arena 使用 Bradley–Terry 模型计算得分。",
        "rows": [
          {
            "rank": 1,
            "name": "Claude Fable 5.2 (xHigh)",
            "provider": "Anthropic",
            "score": 1933,
            "modelId": "claude-fable-5.2",
            "ci": "1895–1970",
            "extra": "468 票",
            "rankRange": "1–3"
          },
          {
            "rank": 2,
            "name": "Claude Opus 5.5 (Max)",
            "provider": "Anthropic",
            "score": 1915,
            "modelId": "claude-opus-5.5",
            "ci": "1886–1943",
            "extra": "826 票",
            "rankRange": "1–4"
          },
          {
            "rank": 3,
            "name": "GPT-6.2 Sol (Max)",
            "provider": "OpenAI",
            "score": 1869,
            "modelId": "gpt-6.2-sol",
            "ci": "1840–1898",
            "extra": "612 票",
            "rankRange": "1–9"
          },
          {
            "rank": 4,
            "name": "Claude Sonnet 5.5 (xHigh)",
            "provider": "Anthropic",
            "score": 1868,
            "modelId": "claude-sonnet-5.5-xhigh",
            "ci": "1847–1889",
            "extra": "1,439 票",
            "rankRange": "2–9"
          },
          {
            "rank": 5,
            "name": "Gemini 4 Carbon (High)",
            "provider": "Google",
            "score": 1842,
            "modelId": "gemini-4-carbon",
            "ci": "1811–1873",
            "extra": "647 票",
            "rankRange": "3–12"
          },
          {
            "rank": 6,
            "name": "GPT-6 Astra (Max)",
            "provider": "OpenAI",
            "score": 1835,
            "modelId": "gpt-6-astra",
            "ci": "1819–1852",
            "extra": "2,282 票",
            "rankRange": "3–12"
          },
          {
            "rank": 7,
            "name": "Gemini 4 Neon (xHigh)",
            "provider": "Google",
            "score": 1832,
            "modelId": "gemini-4-neon",
            "ci": "1802–1862",
            "extra": "538 票",
            "rankRange": "3–12"
          },
          {
            "rank": 8,
            "name": "Qwen4-Max (xHigh)",
            "provider": "Alibaba",
            "score": 1825,
            "modelId": "qwen4-max",
            "ci": "1786–1864",
            "extra": "352 票",
            "rankRange": "3–14"
          },
          {
            "rank": 9,
            "name": "GPT-6.2 Astra (Max)",
            "provider": "OpenAI",
            "score": 1818,
            "modelId": "gpt-6.2-astra",
            "ci": "1788–1848",
            "extra": "569 票",
            "rankRange": "3–14"
          },
          {
            "rank": 10,
            "name": "Claude Sonnet 5.5 (High)",
            "provider": "Anthropic",
            "score": 1817,
            "modelId": "claude-sonnet-5.5-high",
            "ci": "1801–1832",
            "extra": "2,270 票",
            "rankRange": "5–12"
          },
          {
            "rank": 11,
            "name": "Claude Fable 5.1 (Max)",
            "provider": "Anthropic",
            "score": 1808,
            "modelId": "claude-fable-5.1",
            "ci": "1792–1824",
            "extra": "2,220 票",
            "rankRange": "5–14"
          },
          {
            "rank": 12,
            "name": "GPT-6.1 Sol (Max)",
            "provider": "OpenAI",
            "score": 1802,
            "modelId": "gpt-6.1-sol",
            "ci": "1784–1820",
            "extra": "1,588 票",
            "rankRange": "5–14"
          },
          {
            "rank": 13,
            "name": "Gemini 4 Hydrogen (xHigh)",
            "provider": "Google",
            "score": 1769,
            "modelId": "gemini-4-hydrogen",
            "ci": "1741–1797",
            "extra": "554 票",
            "rankRange": "9–16"
          },
          {
            "rank": 14,
            "name": "Muse Wonder Full (Max)",
            "provider": "Meta",
            "score": 1764,
            "modelId": "muse-wonder-full",
            "ci": "1729–1800",
            "extra": "400 票",
            "rankRange": "9–17"
          },
          {
            "rank": 15,
            "name": "GPT-6.1 Terra (Max)",
            "provider": "OpenAI",
            "score": 1731,
            "modelId": "gpt-6.1-terra",
            "ci": "1713–1749",
            "extra": "1,390 票",
            "rankRange": "13–20"
          }
        ],
        "officialDate": "2026-11-23",
        "notes": [
          "名次、分数、区间及票数采用同一次 Arena 官网快照。"
        ]
      },
      {
        "id": "aa-3d",
        "category": "3d",
        "title": "3D 场景",
        "label": "Artificial Analysis AA-3D",
        "source": {
          "name": "Artificial Analysis",
          "url": "https://artificialanalysis.ai/evaluations/aa-3d/"
        },
        "coverage": "收录官方榜单 15 条（完整榜 30 条）",
        "method": "模型在离线沙箱中把文字提纲做成 three.js 交互场景，由招募评审双盲投票得 Elo。官方同时给出名次区间与 95% 置信区间；区间重叠时顺序并未完全确定。GPT-6 Luna (Max) 在全榜中固定为 1000 分锚点，本表未列到该行。",
        "notes": [
          "第 2–4 名的官方名次区间均为 2–4，第 5–8 名为 5–8，小分差不应读成稳固排位。"
        ],
        "rows": [
          {
            "rank": 1,
            "name": "GPT-6.2 Astra (Max)",
            "provider": "OpenAI",
            "score": 1318,
            "rankRange": "1",
            "ci": "±31（1286–1349）",
            "modelId": "gpt-6.2-astra"
          },
          {
            "rank": 2,
            "name": "Claude Fable 5.2 (Max, Default Fallback)",
            "provider": "Anthropic",
            "score": 1271,
            "rankRange": "2–4",
            "ci": "±25（1246–1297）",
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 3,
            "name": "GPT-6.2 Sol (Max)",
            "provider": "OpenAI",
            "score": 1259,
            "rankRange": "2–4",
            "ci": "±28（1231–1288）",
            "modelId": "gpt-6.2-sol"
          },
          {
            "rank": 4,
            "name": "Gemini 4 Neon (Xhigh)",
            "provider": "Google",
            "score": 1246,
            "rankRange": "2–4",
            "ci": "±31（1215–1278）",
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 5,
            "name": "Claude Sonnet 5.5 (Max, Default Fallback)",
            "provider": "Anthropic",
            "score": 1204,
            "rankRange": "5–8",
            "ci": "±28（1176–1232）",
            "modelId": "claude-sonnet-5.5"
          },
          {
            "rank": 6,
            "name": "Claude Opus 5.5 (Max, Default Fallback)",
            "provider": "Anthropic",
            "score": 1202,
            "rankRange": "5–8",
            "ci": "±28（1174–1231）",
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 7,
            "name": "Gemini 4 Carbon (High)",
            "provider": "Google",
            "score": 1200,
            "rankRange": "5–8",
            "ci": "±23（1177–1223）",
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 8,
            "name": "Gemini 4 Hydrogen (Xhigh)",
            "provider": "Google",
            "score": 1196,
            "rankRange": "5–9",
            "ci": "±29（1167–1225）",
            "modelId": "gemini-4-hydrogen"
          },
          {
            "rank": 9,
            "name": "GPT-6 Astra (Max)",
            "provider": "OpenAI",
            "score": 1168,
            "rankRange": "8–10",
            "ci": "±28（1141–1196）",
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 10,
            "name": "Gemini 4 Argon (High)",
            "provider": "Google",
            "score": 1147,
            "rankRange": "9–13",
            "ci": "±30（1117–1176）",
            "modelId": "gemini-4-argon"
          },
          {
            "rank": 11,
            "name": "Claude Fable 5.1 (Max, Default Fallback)",
            "provider": "Anthropic",
            "score": 1139,
            "rankRange": "10–14",
            "ci": "±28（1111–1167）",
            "modelId": "claude-fable-5.1"
          },
          {
            "rank": 12,
            "name": "GPT-6 Sol (Max)",
            "provider": "OpenAI",
            "score": 1131,
            "rankRange": "10–14",
            "ci": "±27（1104–1159）",
            "modelId": "gpt-6-sol"
          },
          {
            "rank": 13,
            "name": "GPT-6.1 Sol (Max)",
            "provider": "OpenAI",
            "score": 1121,
            "rankRange": "10–14",
            "ci": "±28（1093–1149）",
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 14,
            "name": "Kimi K3.1 Pro",
            "provider": "Moonshot",
            "score": 1112,
            "rankRange": "11–14",
            "ci": "±29（1083–1141）",
            "modelId": "kimi-k3.1-pro"
          },
          {
            "rank": 15,
            "name": "Muse Spark 1.3 (Max)",
            "provider": "Meta",
            "score": 1032,
            "rankRange": "15–16",
            "ci": "±27（1005–1058）",
            "modelId": "muse-spark-1.3"
          }
        ],
        "sourceVersion": "v1.0",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "spline-3d",
        "category": "3d",
        "title": "Spline 交互场景",
        "label": "Spline Arena · 3D",
        "source": {
          "name": "Spline Arena",
          "url": "https://spline.design/arena"
        },
        "officialDate": "2026-11-28",
        "coverage": "官方表格全部 17 条",
        "method": "模型根据描述制作交互式 3D 场景，用户盲选对比结果。保留官方 Rating 与 ± 区间，同时记录表现、成本和耗时。",
        "rows": [
          {
            "rank": 1,
            "name": "Gemini 4 Neon",
            "provider": "Google",
            "score": 1640,
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 2,
            "name": "Claude Fable 5.2",
            "provider": "Anthropic",
            "score": 1627,
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 3,
            "name": "Gemini 4 Carbon",
            "provider": "Google",
            "score": 1583,
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 4,
            "name": "Gemini 4 Argon",
            "provider": "Google",
            "score": 1582,
            "modelId": "gemini-4-argon"
          },
          {
            "rank": 5,
            "name": "GPT-6.2 Sol",
            "provider": "OpenAI",
            "score": 1575,
            "modelId": "gpt-6.2-sol"
          },
          {
            "rank": 6,
            "name": "GPT-6.2 Astra",
            "provider": "OpenAI",
            "score": 1575,
            "modelId": "gpt-6.2-astra"
          },
          {
            "rank": 7,
            "name": "Gemini 4 Hydrogen",
            "provider": "Google",
            "score": 1570,
            "modelId": "gemini-4-hydrogen"
          },
          {
            "rank": 8,
            "name": "Claude Opus 5.5",
            "provider": "Anthropic",
            "score": 1566,
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 9,
            "name": "GPT-6 Astra",
            "provider": "OpenAI",
            "score": 1491,
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 10,
            "name": "Claude Fable 5.1",
            "provider": "Anthropic",
            "score": 1469,
            "modelId": "claude-fable-5.1"
          },
          {
            "rank": 11,
            "name": "GPT-6.1 Sol",
            "provider": "OpenAI",
            "score": 1467,
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 12,
            "name": "Claude Sonnet 5.5",
            "provider": "Anthropic",
            "score": 1452,
            "modelId": "claude-sonnet-5.5"
          },
          {
            "rank": 13,
            "name": "Kimi K3.1 Pro",
            "provider": "Moonshot",
            "score": 1418,
            "modelId": "kimi-k3.1-pro"
          },
          {
            "rank": 14,
            "name": "Gemini 3.8 Flash",
            "provider": "Google",
            "score": 1413,
            "modelId": "gemini-3.8-flash"
          },
          {
            "rank": 15,
            "name": "Grok 4.7",
            "provider": "xAI",
            "score": 1398,
            "modelId": "grok-4.7"
          },
          {
            "rank": 16,
            "name": "GLM 5.3",
            "provider": "Zhipu AI",
            "score": 1349,
            "modelId": "glm-5.3"
          },
          {
            "rank": 17,
            "name": "DeepSeek V4 Pro",
            "provider": "DeepSeek",
            "score": 1311,
            "modelId": "deepseek-v4-pro"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "da-3d",
        "category": "3d",
        "title": "单轮 3D 设计",
        "label": "DesignArena · 3D Design HTML",
        "source": {
          "name": "DesignArena",
          "url": "https://www.designarena.ai/leaderboard/3d-design"
        },
        "officialDate": "2026-11-29 03:16 JST",
        "coverage": "收录官方榜单 15 条",
        "method": "按单轮 HTML 口径比较模型生成的交互式 3D 作品。 公开榜按用户偏好用 Bradley–Terry 模型计算 Elo。",
        "rows": [
          {
            "rank": 1,
            "name": "GPT-6 Astra (max)",
            "provider": "OpenAI",
            "score": 1515,
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 2,
            "name": "Claude Fable 5.2",
            "provider": "Anthropic",
            "score": 1511,
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 3,
            "name": "Gemini 4 Neon",
            "provider": "Google",
            "score": 1486,
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 4,
            "name": "Gemini 4 Carbon",
            "provider": "Google",
            "score": 1471,
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 5,
            "name": "GPT-6.2 Sol",
            "provider": "OpenAI",
            "score": 1464,
            "modelId": "gpt-6.2-sol"
          },
          {
            "rank": 6,
            "name": "Claude Opus 5.5",
            "provider": "Anthropic",
            "score": 1449,
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 7,
            "name": "Inkling 2 Small",
            "provider": "Thinking Machines",
            "score": 1443,
            "modelId": "inkling-2-small"
          },
          {
            "rank": 8,
            "name": "Qwen4-Max",
            "provider": "Alibaba",
            "score": 1431,
            "modelId": "qwen4-max"
          },
          {
            "rank": 9,
            "name": "GPT-6.2 Astra",
            "provider": "OpenAI",
            "score": 1427,
            "modelId": "gpt-6.2-astra"
          },
          {
            "rank": 10,
            "name": "Kimi K3.1 Pro",
            "provider": "Moonshot",
            "score": 1420,
            "modelId": "kimi-k3.1-pro"
          },
          {
            "rank": 11,
            "name": "Muse Wonder (max)",
            "provider": "Meta",
            "score": 1419,
            "modelId": "muse-wonder"
          },
          {
            "rank": 12,
            "name": "GPT-6.1 Sol",
            "provider": "OpenAI",
            "score": 1418,
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 13,
            "name": "Gemini 4 Hydrogen",
            "provider": "Google",
            "score": 1400,
            "modelId": "gemini-4-hydrogen"
          },
          {
            "rank": 14,
            "name": "Claude Sonnet 5.5",
            "provider": "Anthropic",
            "score": 1395,
            "modelId": "claude-sonnet-5.5"
          },
          {
            "rank": 15,
            "name": "Claude Fable 5.1",
            "provider": "Anthropic",
            "score": 1374,
            "modelId": "claude-fable-5.1"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "da-blender",
        "category": "3d",
        "title": "Blender 设计",
        "label": "DesignArena · Blender",
        "source": {
          "name": "DesignArena",
          "url": "https://www.designarena.ai/leaderboard?board=blender&section=3d"
        },
        "officialDate": "2026-11-29 03:18 JST",
        "coverage": "收录官方榜单 15 条",
        "method": "比较用 Blender 制作的 3D 产出。 公开榜按用户偏好用 Bradley–Terry 模型计算 Elo。",
        "rows": [
          {
            "rank": 1,
            "name": "Claude Opus 5.5 (max)",
            "provider": "Anthropic",
            "score": 1370,
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 2,
            "name": "GPT-6 Astra (max)",
            "provider": "OpenAI",
            "score": 1369,
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 3,
            "name": "GPT-6.1 Sol (max)",
            "provider": "OpenAI",
            "score": 1341,
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 4,
            "name": "Gemini 4 Argon",
            "provider": "Google",
            "score": 1333,
            "modelId": "gemini-4-argon"
          },
          {
            "rank": 5,
            "name": "Meshy 7.1",
            "provider": "Meshy",
            "score": 1327,
            "modelId": "meshy-v7.1"
          },
          {
            "rank": 6,
            "name": "Claude Sonnet 5.5",
            "provider": "Anthropic",
            "score": 1226,
            "modelId": "claude-sonnet-5.5"
          },
          {
            "rank": 7,
            "name": "Gemini 3.8 Flash",
            "provider": "Google",
            "score": 1147,
            "modelId": "gemini-3.8-flash"
          },
          {
            "rank": 8,
            "name": "Tripo H3.1",
            "provider": "VAST",
            "score": 1118,
            "modelId": "tripo-h3.1"
          },
          {
            "rank": 9,
            "name": "Kimi K3",
            "provider": "Moonshot",
            "score": 1117,
            "modelId": "kimi-k3"
          },
          {
            "rank": 10,
            "name": "Muse Wonder (max)",
            "provider": "Meta",
            "score": 1116,
            "modelId": "muse-wonder"
          },
          {
            "rank": 11,
            "name": "Hunyuan3D v3.1 Pro",
            "provider": "Tencent",
            "score": 1112,
            "modelId": "hunyuan3d-3.1-pro"
          },
          {
            "rank": 12,
            "name": "GPT-5.6 Sol (xhigh)",
            "provider": "OpenAI",
            "score": 1111,
            "modelId": "gpt-5.6-sol"
          },
          {
            "rank": 13,
            "name": "Grok 4.6",
            "provider": "xAI",
            "score": 1109,
            "modelId": "grok-4.6"
          },
          {
            "rank": 14,
            "name": "Rodin Gen-2.5",
            "provider": "Deemos",
            "score": 1093,
            "modelId": "rodin-gen-2.5"
          },
          {
            "rank": 15,
            "name": "Muse Spark 1.3 (xhigh)",
            "provider": "Meta",
            "score": 1093,
            "modelId": "muse-spark-1.3"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "rapidata-image-3d",
        "category": "3d",
        "title": "图生 3D 资产",
        "label": "Rapidata · 图生 3D 资产",
        "source": {
          "name": "Rapidata",
          "url": "https://www.benchmark.ai/image-to-3d"
        },
        "officialDate": "2026-11-28",
        "coverage": "官方默认展开 12 条（全部 14 条）",
        "method": "以单张图为输入，统一渲染为转台动画，由评审比较资产的几何与外观还原度。 采用人工两两比较拟合的 Elo，区间为官方 95% Wald 区间。",
        "rows": [
          {
            "rank": 1,
            "name": "Hi3D v3.0",
            "provider": "Hitem3D (Math Magic)",
            "score": 1397,
            "modelId": "hi3d-v3.0"
          },
          {
            "rank": 2,
            "name": "Meshy v7.1",
            "provider": "Meshy",
            "score": 1314,
            "modelId": "meshy-v7.1"
          },
          {
            "rank": 3,
            "name": "Meshy v7",
            "provider": "Meshy",
            "score": 1311,
            "modelId": "meshy-v7"
          },
          {
            "rank": 4,
            "name": "Tripo H3.1",
            "provider": "VAST (Tripo)",
            "score": 1264,
            "modelId": "tripo-h3.1"
          },
          {
            "rank": 5,
            "name": "Hunyuan3D 3.1 Pro",
            "provider": "Tencent",
            "score": 1154,
            "modelId": "hunyuan3d-3.1-pro"
          },
          {
            "rank": 6,
            "name": "Seed3D 2.0",
            "provider": "ByteDance",
            "score": 1103,
            "modelId": "seed3d-2.0"
          },
          {
            "rank": 7,
            "name": "TRELLIS.2 Open Weights",
            "provider": "Microsoft",
            "score": 1013,
            "modelId": "trellis.2"
          },
          {
            "rank": 8,
            "name": "Rodin Gen-2.5 High",
            "provider": "Deemos (Hyper3D)",
            "score": 972,
            "modelId": "rodin-gen-2.5-high"
          },
          {
            "rank": 9,
            "name": "Pixal3D Open Weights",
            "provider": "Tencent (ARC Lab)",
            "score": 837,
            "modelId": "pixal3d"
          },
          {
            "rank": 10,
            "name": "Rodin Gen-2.5 Low",
            "provider": "Deemos (Hyper3D)",
            "score": 787,
            "modelId": "rodin-gen-2.5-low"
          },
          {
            "rank": 11,
            "name": "Idol Max",
            "provider": "Speridlabs",
            "score": 773,
            "modelId": "idol-max"
          },
          {
            "rank": 12,
            "name": "Hunyuan3D 2.1 Open Weights",
            "provider": "Tencent",
            "score": 759,
            "modelId": "hunyuan3d-2.1"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "rapidata-code-3d",
        "category": "3d",
        "title": "文字转 Three.js",
        "label": "Rapidata · 文字转 Three.js",
        "source": {
          "name": "Rapidata",
          "url": "https://www.benchmark.ai/text-to-3d-code"
        },
        "officialDate": "2026-11-28",
        "coverage": "官方默认展开 12 条（全部 34 条）",
        "method": "语言模型从文字提示编写 Three.js 代码生成物体，由人工比较结果。 采用人工两两比较拟合的 Elo，区间为官方 95% Wald 区间。",
        "rows": [
          {
            "rank": 1,
            "name": "gemini-4-carbon",
            "provider": "Google",
            "score": 1722,
            "ci": "1706–1738",
            "extra": "17,908 场，胜率 82.9%",
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 2,
            "name": "gemini-4-neon",
            "provider": "Google",
            "score": 1707,
            "ci": "1689–1725",
            "extra": "13,188 场，胜率 81.9%",
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 3,
            "name": "gpt-6.2-astra",
            "provider": "OpenAI",
            "score": 1531,
            "ci": "1515–1547",
            "extra": "14,000 场，胜率 75.2%",
            "modelId": "gpt-6.2-astra"
          },
          {
            "rank": 4,
            "name": "gemini-4-argon",
            "provider": "Google",
            "score": 1499,
            "ci": "1487–1511",
            "extra": "27,277 场，胜率 76.2%",
            "modelId": "gemini-4-argon"
          },
          {
            "rank": 5,
            "name": "gpt-6.2-sol",
            "provider": "OpenAI",
            "score": 1495,
            "ci": "1479–1511",
            "extra": "13,588 场，胜率 73.6%",
            "modelId": "gpt-6.2-sol"
          },
          {
            "rank": 6,
            "name": "gpt-6-astra",
            "provider": "OpenAI",
            "score": 1448,
            "ci": "1437–1459",
            "extra": "32,638 场，胜率 74.9%",
            "modelId": "gpt-6-astra"
          },
          {
            "rank": 7,
            "name": "gemini-4-hydrogen",
            "provider": "Google",
            "score": 1378,
            "ci": "1364–1392",
            "extra": "16,292 场，胜率 68.7%",
            "modelId": "gemini-4-hydrogen"
          },
          {
            "rank": 8,
            "name": "claude-fable-5.2",
            "provider": "Anthropic",
            "score": 1359,
            "ci": "1346–1372",
            "extra": "19,100 场，胜率 68.1%",
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 9,
            "name": "gpt-6.1-sol",
            "provider": "OpenAI",
            "score": 1346,
            "ci": "1336–1356",
            "extra": "32,155 场，胜率 70.2%",
            "modelId": "gpt-6.1-sol"
          },
          {
            "rank": 10,
            "name": "muse-wonder-full",
            "provider": "Meta",
            "score": 1326,
            "ci": "1313–1339",
            "extra": "19,740 场，胜率 66.6%",
            "modelId": "muse-wonder-full"
          },
          {
            "rank": 11,
            "name": "qwen4-max",
            "provider": "Alibaba",
            "score": 1286,
            "ci": "1272–1300",
            "extra": "14,428 场，胜率 64.0%",
            "modelId": "qwen4-max"
          },
          {
            "rank": 12,
            "name": "kimi-k3.1-pro Open Weights",
            "provider": "Moonshot",
            "score": 1215,
            "ci": "1203–1227",
            "extra": "20,420 场，胜率 61.3%",
            "modelId": "kimi-k3.1-pro-open-weights"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "lmarena-text",
        "category": "text",
        "title": "综合文本",
        "label": "LMArena Text",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/chat/text",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest"
        },
        "officialDate": "2026-11-22",
        "coverage": "官方可见前 15 名，非全榜（官方页标注 427 个模型、9,241,799 票）",
        "method": "日常对话双盲投票，带 style control。下表得分与名次取自 arena.ai 公开页的四舍五入值；95% 置信区间与票数取自 LMArena 官方数据集（leaderboard-dataset，发布日 2026-11-22，overall 分类）。前排名次的区间有重叠。",
        "rows": [
          {
            "rank": 1,
            "name": "Gemini 4 Carbon (High)",
            "provider": "Google",
            "score": 1527,
            "ci": "1517–1536",
            "extra": "4,255 票",
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 2,
            "name": "Gemini 4 Argon (High)",
            "provider": "Google",
            "score": 1520,
            "ci": "1515–1525",
            "extra": "28,856 票",
            "modelId": "gemini-4-argon"
          },
          {
            "rank": 3,
            "name": "Gemini 4 Neon (High)",
            "provider": "Google",
            "score": 1512,
            "ci": "1504–1521",
            "extra": "5,611 票",
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 4,
            "name": "Muse Wonder (Max)",
            "provider": "Meta",
            "score": 1512,
            "ci": "1506–1518",
            "extra": "17,102 票",
            "modelId": "muse-wonder"
          },
          {
            "rank": 5,
            "name": "Claude Opus 5.5 (High)",
            "provider": "Anthropic",
            "score": 1507,
            "ci": "1501–1513",
            "extra": "18,959 票",
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 6,
            "name": "Claude Fable 5 (High)",
            "provider": "Anthropic",
            "score": 1504,
            "ci": "1500–1508",
            "extra": "45,277 票",
            "modelId": "claude-fable-5"
          },
          {
            "rank": 7,
            "name": "Claude Opus 4.6 (High)",
            "provider": "Anthropic",
            "score": 1503,
            "ci": "1500–1506",
            "extra": "84,109 票",
            "modelId": "claude-opus-4.6"
          },
          {
            "rank": 8,
            "name": "Claude Fable 5.2 (Max)",
            "provider": "Anthropic",
            "score": 1502,
            "ci": "1494–1511",
            "extra": "5,842 票",
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 9,
            "name": "Claude Fable 5.1 (Max)",
            "provider": "Anthropic",
            "score": 1502,
            "ci": "1497–1507",
            "extra": "22,920 票",
            "modelId": "claude-fable-5.1"
          },
          {
            "rank": 10,
            "name": "Claude Opus 4.7 (High)",
            "provider": "Anthropic",
            "score": 1501,
            "ci": "1497–1505",
            "extra": "64,030 票",
            "modelId": "claude-opus-4.7"
          },
          {
            "rank": 11,
            "name": "Gemini 3.8 Flash (High)",
            "provider": "Google",
            "score": 1498,
            "ci": "1494–1502",
            "extra": "76,031 票",
            "modelId": "gemini-3.8-flash"
          },
          {
            "rank": 12,
            "name": "Muse Spark 1.3 (Max)",
            "provider": "Meta",
            "score": 1498,
            "ci": "1493–1503",
            "extra": "31,093 票",
            "modelId": "muse-spark-1.3"
          },
          {
            "rank": 13,
            "name": "Claude Opus 4.6",
            "provider": "Anthropic",
            "score": 1496,
            "ci": "1493–1500",
            "extra": "88,895 票",
            "modelId": "claude-opus-4.6-default"
          },
          {
            "rank": 14,
            "name": "Claude Opus 4.7",
            "provider": "Anthropic",
            "score": 1494,
            "ci": "1490–1498",
            "extra": "65,114 票",
            "modelId": "claude-opus-4.7-default"
          },
          {
            "rank": 15,
            "name": "Muse Spark 1.2 (xHigh)",
            "provider": "Meta",
            "score": 1493,
            "ci": "1487–1498",
            "extra": "18,973 票",
            "modelId": "muse-spark-1.2"
          }
        ],
        "notes": [
          "区间与单模型票数来自 Arena 官方数据集。"
        ],
        "carriedForward": {
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-22 的当前前 15 名顺序与部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        }
      },
      {
        "id": "arena-creative-writing",
        "category": "text",
        "title": "创意写作",
        "label": "Arena · 创意写作",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/chat/text/creative-writing",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest"
        },
        "officialDate": "2026-11-22",
        "coverage": "官方前 15 名（官方数据集 425 条，网页 1,508,322 票）",
        "method": "Text Arena 的创意写作任务，人类偏好评分使用风格控制。 名次、得分及置信区间取自 Arena 官方数据集，得分四舍五入为整数。",
        "rows": [
          {
            "rank": 1,
            "name": "Claude Fable 5.2 (Max)",
            "provider": "Anthropic",
            "score": 1525,
            "ci": "1507–1543",
            "extra": "1,254 票",
            "modelId": "claude-fable-5.2"
          },
          {
            "rank": 2,
            "name": "Gemini 4 Argon (High)",
            "provider": "Google",
            "score": 1521,
            "ci": "1512–1530",
            "extra": "6,772 票",
            "modelId": "gemini-4-argon"
          },
          {
            "rank": 3,
            "name": "Claude Opus 5.5 (High)",
            "provider": "Anthropic",
            "score": 1518,
            "ci": "1507–1528",
            "extra": "4,561 票",
            "modelId": "claude-opus-5.5"
          },
          {
            "rank": 4,
            "name": "Gemini 4 Carbon (High)",
            "provider": "Google",
            "score": 1518,
            "ci": "1497–1538",
            "extra": "1,006 票",
            "modelId": "gemini-4-carbon"
          },
          {
            "rank": 5,
            "name": "Gemini 4 Neon (High)",
            "provider": "Google",
            "score": 1504,
            "ci": "1485–1522",
            "extra": "1,226 票",
            "modelId": "gemini-4-neon"
          },
          {
            "rank": 6,
            "name": "Claude Fable 5 (High)",
            "provider": "Anthropic",
            "score": 1501,
            "ci": "1494–1508",
            "extra": "9,786 票",
            "modelId": "claude-fable-5"
          },
          {
            "rank": 7,
            "name": "Claude Opus 4.6 (High)",
            "provider": "Anthropic",
            "score": 1498,
            "ci": "1492–1504",
            "extra": "15,560 票",
            "modelId": "claude-opus-4.6"
          },
          {
            "rank": 8,
            "name": "Gemini 4 Hydrogen (High)",
            "provider": "Google",
            "score": 1492,
            "ci": "1472–1512",
            "extra": "1,025 票",
            "modelId": "gemini-4-hydrogen"
          },
          {
            "rank": 9,
            "name": "Claude Fable 5.1 (Max)",
            "provider": "Anthropic",
            "score": 1492,
            "ci": "1482–1501",
            "extra": "5,251 票",
            "modelId": "claude-fable-5.1"
          },
          {
            "rank": 10,
            "name": "Gemini 3.8 Flash (High)",
            "provider": "Google",
            "score": 1490,
            "ci": "1483–1496",
            "extra": "17,288 票",
            "modelId": "gemini-3.8-flash"
          },
          {
            "rank": 11,
            "name": "Claude Opus 4.7 (High)",
            "provider": "Anthropic",
            "score": 1489,
            "ci": "1483–1496",
            "extra": "11,536 票",
            "modelId": "claude-opus-4.7"
          },
          {
            "rank": 12,
            "name": "Muse Wonder (Max)",
            "provider": "Meta",
            "score": 1488,
            "ci": "1477–1499",
            "extra": "3,945 票",
            "modelId": "muse-wonder"
          },
          {
            "rank": 13,
            "name": "Gemini 3.7 Flash (High)",
            "provider": "Google",
            "score": 1487,
            "ci": "1479–1496",
            "extra": "7,381 票",
            "modelId": "gemini-3.7-flash"
          },
          {
            "rank": 14,
            "name": "Gemini 3 Pro",
            "provider": "Google",
            "score": 1484,
            "ci": "1476–1492",
            "extra": "6,482 票",
            "modelId": "gemini-3-pro"
          },
          {
            "rank": 15,
            "name": "Claude Opus 4.7",
            "provider": "Anthropic",
            "score": 1482,
            "ci": "1475–1489",
            "extra": "11,777 票",
            "modelId": "claude-opus-4.7-default"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "arena-t2i",
        "category": "image",
        "title": "文生图总榜",
        "label": "Arena · 文生图总榜",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/image/text-to-image",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_to_image/latest"
        },
        "officialDate": "2026-11-21",
        "coverage": "官方前 15 名（官方数据集 87 条，网页 7,045,110 票）",
        "method": "文生图各类提示的综合人类偏好。 名次、得分及置信区间取自 Arena 官方数据集，得分四舍五入为整数。",
        "rows": [
          {
            "rank": 1,
            "name": "GPT-Image-2.5 Sunburst",
            "provider": "OpenAI",
            "score": 1429,
            "ci": "1424–1434",
            "extra": "73,040 票",
            "modelId": "gpt-image-2.5-sunburst"
          },
          {
            "rank": 2,
            "name": "GPT-Image-2.6 Sunburst (Medium)",
            "provider": "OpenAI",
            "score": 1412,
            "ci": "1403–1421",
            "extra": "7,168 票",
            "modelId": "gpt-image-2.6-sunburst"
          },
          {
            "rank": 3,
            "name": "GPT-Image-2.5 Flare",
            "provider": "OpenAI",
            "score": 1400,
            "ci": "1395–1405",
            "extra": "72,202 票",
            "modelId": "gpt-image-2.5-flare"
          },
          {
            "rank": 4,
            "name": "MAI-Image-2.7",
            "provider": "Microsoft",
            "score": 1385,
            "ci": "1374–1395",
            "extra": "4,485 票",
            "modelId": "mai-image-2.7"
          },
          {
            "rank": 5,
            "name": "GPT-Image-2 (Medium)",
            "provider": "OpenAI",
            "score": 1382,
            "ci": "1378–1385",
            "extra": "112,925 票",
            "modelId": "gpt-image-2"
          },
          {
            "rank": 6,
            "name": "GPT-Image-2.6 Flare (Medium)",
            "provider": "OpenAI",
            "score": 1376,
            "ci": "1367–1385",
            "extra": "7,042 票",
            "modelId": "gpt-image-2.6-flare"
          },
          {
            "rank": 7,
            "name": "MAI-Image-2.6",
            "provider": "Microsoft",
            "score": 1329,
            "ci": "1324–1334",
            "extra": "43,475 票",
            "modelId": "mai-image-2.6"
          },
          {
            "rank": 8,
            "name": "Grok Imagine Image 2.0",
            "provider": "xAI",
            "score": 1318,
            "ci": "1311–1326",
            "extra": "9,877 票",
            "modelId": "grok-imagine-image-2.0"
          },
          {
            "rank": 9,
            "name": "Gemini Nano Banana 2.1",
            "provider": "Google",
            "score": 1305,
            "ci": "1300–1310",
            "extra": "45,471 票",
            "modelId": "nano-banana-2.1"
          },
          {
            "rank": 10,
            "name": "Reve 2.1",
            "provider": "Reve",
            "score": 1302,
            "ci": "1294–1309",
            "extra": "7,896 票",
            "modelId": "reve-2.1"
          },
          {
            "rank": 11,
            "name": "Grok Imagine Image 2.0 (20260801)",
            "provider": "xAI",
            "score": 1288,
            "ci": "1283–1293",
            "extra": "41,806 票",
            "modelId": "grok-imagine-image-2.0-20260801"
          },
          {
            "rank": 12,
            "name": "Reve 2.0",
            "provider": "Reve",
            "score": 1268,
            "ci": "1262–1275",
            "extra": "15,283 票",
            "modelId": "reve-2.0"
          },
          {
            "rank": 13,
            "name": "Muse Image",
            "provider": "Meta",
            "score": 1265,
            "ci": "1261–1270",
            "extra": "64,207 票",
            "modelId": "muse-image"
          },
          {
            "rank": 14,
            "name": "Gemini 3.1 Flash Image (nano-banana-2, Web Search)",
            "provider": "Google",
            "score": 1256,
            "ci": "1253–1260",
            "extra": "87,077 票",
            "modelId": "gemini-3.1-flash-image-nano-banana-2-web-search"
          },
          {
            "rank": 15,
            "name": "Qwen-Image-3.0-Pro",
            "provider": "Alibaba",
            "score": 1254,
            "ci": "1247–1261",
            "extra": "10,900 票",
            "modelId": "qwen-image-3.0-pro"
          }
        ],
        "notes": [
          "官网显示 2026-11-21，官方数据集记录的发布日期为 2026-11-20。"
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "lmarena-art",
        "category": "image",
        "title": "艺术生图",
        "label": "LMArena 文生图 · Art",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/image/text-to-image/art",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_to_image/latest"
        },
        "officialDate": "2026-11-21",
        "coverage": "官方可见前 15 名，非全榜（官方页标注 87 个模型、936,517 票）",
        "method": "文生图 Art 分类榜，不是文生图总榜，也不可与改图榜或 Artificial Analysis 生图榜加总。相同得分按官方排序保留，不合并为同一名次。",
        "notes": [
          "区间与单模型票数来自 Arena 官方数据集。官网显示 2026-11-21，数据集记录的发布日期为 2026-11-20。"
        ],
        "rows": [
          {
            "rank": 1,
            "name": "GPT-Image-2.6 Sunburst (Medium)",
            "provider": "OpenAI",
            "score": 1421,
            "ci": "1400–1443",
            "extra": "999 票",
            "modelId": "gpt-image-2.6-sunburst"
          },
          {
            "rank": 2,
            "name": "GPT-Image-2.5 Sunburst",
            "provider": "OpenAI",
            "score": 1418,
            "ci": "1409–1427",
            "extra": "10,217 票",
            "modelId": "gpt-image-2.5-sunburst"
          },
          {
            "rank": 3,
            "name": "GPT-Image-2.5 Flare",
            "provider": "OpenAI",
            "score": 1392,
            "ci": "1383–1401",
            "extra": "10,133 票",
            "modelId": "gpt-image-2.5-flare"
          },
          {
            "rank": 4,
            "name": "MAI-Image-2.7",
            "provider": "Microsoft",
            "score": 1380,
            "ci": "1358–1402",
            "extra": "765 票",
            "modelId": "mai-image-2.7"
          },
          {
            "rank": 5,
            "name": "GPT-Image-2 (Medium)",
            "provider": "OpenAI",
            "score": 1374,
            "ci": "1368–1381",
            "extra": "14,811 票",
            "modelId": "gpt-image-2"
          },
          {
            "rank": 6,
            "name": "GPT-Image-2.6 Flare (Medium)",
            "provider": "OpenAI",
            "score": 1373,
            "ci": "1353–1393",
            "extra": "1,044 票",
            "modelId": "gpt-image-2.6-flare"
          },
          {
            "rank": 7,
            "name": "MAI-Image-2.6",
            "provider": "Microsoft",
            "score": 1333,
            "ci": "1324–1342",
            "extra": "6,090 票",
            "modelId": "mai-image-2.6"
          },
          {
            "rank": 8,
            "name": "Grok Imagine Image 2.0",
            "provider": "xAI",
            "score": 1333,
            "ci": "1315–1350",
            "extra": "1,173 票",
            "modelId": "grok-imagine-image-2.0"
          },
          {
            "rank": 9,
            "name": "Reve 2.1",
            "provider": "Reve",
            "score": 1295,
            "ci": "1278–1312",
            "extra": "1,129 票",
            "modelId": "reve-2.1"
          },
          {
            "rank": 10,
            "name": "Grok Imagine Image 2.0 (20260801)",
            "provider": "xAI",
            "score": 1277,
            "ci": "1268–1286",
            "extra": "5,520 票",
            "modelId": "grok-imagine-image-2.0-20260801"
          },
          {
            "rank": 11,
            "name": "MAI-Image-2.5",
            "provider": "Microsoft",
            "score": 1276,
            "ci": "1269–1284",
            "extra": "8,605 票",
            "modelId": "mai-image-2.5"
          },
          {
            "rank": 12,
            "name": "Gemini Nano Banana 2.1",
            "provider": "Google",
            "score": 1275,
            "ci": "1265–1284",
            "extra": "6,250 票",
            "modelId": "nano-banana-2.1"
          },
          {
            "rank": 13,
            "name": "Seedream 5.0 Pro",
            "provider": "ByteDance",
            "score": 1258,
            "ci": "1252–1265",
            "extra": "15,851 票",
            "modelId": "seedream-5.0-pro"
          },
          {
            "rank": 14,
            "name": "Gemini 3.1 Flash-Lite Image (nano-banana-2-lite)",
            "provider": "Google",
            "score": 1258,
            "ci": "1246–1270",
            "extra": "2,360 票",
            "modelId": "nano-banana-2-lite"
          },
          {
            "rank": 15,
            "name": "Reve 2.0",
            "provider": "Reve",
            "score": 1258,
            "ci": "1245–1271",
            "extra": "2,061 票",
            "modelId": "reve-2.0"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "arena-commercial-image",
        "category": "image",
        "title": "商品与品牌生图",
        "label": "Arena · 商品与品牌生图",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/image/text-to-image/commercial-design",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_to_image/latest"
        },
        "officialDate": "2026-11-21",
        "coverage": "官方前 15 名（官方数据集 87 条，网页 2,202,267 票）",
        "method": "聚焦产品、品牌和商业设计的文生图提示。 名次、得分及置信区间取自 Arena 官方数据集，得分四舍五入为整数。",
        "rows": [
          {
            "rank": 1,
            "name": "GPT-Image-2.5 Sunburst",
            "provider": "OpenAI",
            "score": 1420,
            "ci": "1413–1427",
            "extra": "23,555 票",
            "modelId": "gpt-image-2.5-sunburst"
          },
          {
            "rank": 2,
            "name": "GPT-Image-2.6 Sunburst (Medium)",
            "provider": "OpenAI",
            "score": 1397,
            "ci": "1383–1412",
            "extra": "2,314 票",
            "modelId": "gpt-image-2.6-sunburst"
          },
          {
            "rank": 3,
            "name": "GPT-Image-2 (Medium)",
            "provider": "OpenAI",
            "score": 1386,
            "ci": "1380–1391",
            "extra": "41,251 票",
            "modelId": "gpt-image-2"
          },
          {
            "rank": 4,
            "name": "GPT-Image-2.5 Flare",
            "provider": "OpenAI",
            "score": 1383,
            "ci": "1376–1390",
            "extra": "23,152 票",
            "modelId": "gpt-image-2.5-flare"
          },
          {
            "rank": 5,
            "name": "MAI-Image-2.7",
            "provider": "Microsoft",
            "score": 1378,
            "ci": "1362–1394",
            "extra": "1,617 票",
            "modelId": "mai-image-2.7"
          },
          {
            "rank": 6,
            "name": "GPT-Image-2.6 Flare (Medium)",
            "provider": "OpenAI",
            "score": 1370,
            "ci": "1356–1383",
            "extra": "2,279 票",
            "modelId": "gpt-image-2.6-flare"
          },
          {
            "rank": 7,
            "name": "MAI-Image-2.6",
            "provider": "Microsoft",
            "score": 1334,
            "ci": "1327–1341",
            "extra": "13,247 票",
            "modelId": "mai-image-2.6"
          },
          {
            "rank": 8,
            "name": "Grok Imagine Image 2.0",
            "provider": "xAI",
            "score": 1326,
            "ci": "1313–1338",
            "extra": "2,396 票",
            "modelId": "grok-imagine-image-2.0"
          },
          {
            "rank": 9,
            "name": "Gemini Nano Banana 2.1",
            "provider": "Google",
            "score": 1318,
            "ci": "1310–1325",
            "extra": "13,233 票",
            "modelId": "nano-banana-2.1"
          },
          {
            "rank": 10,
            "name": "Reve 2.1",
            "provider": "Reve",
            "score": 1316,
            "ci": "1305–1328",
            "extra": "2,849 票",
            "modelId": "reve-2.1"
          },
          {
            "rank": 11,
            "name": "Grok Imagine Image 2.0 (20260801)",
            "provider": "xAI",
            "score": 1289,
            "ci": "1282–1296",
            "extra": "12,836 票",
            "modelId": "grok-imagine-image-2.0-20260801"
          },
          {
            "rank": 12,
            "name": "Reve 2.0",
            "provider": "Reve",
            "score": 1279,
            "ci": "1271–1288",
            "extra": "5,915 票",
            "modelId": "reve-2.0"
          },
          {
            "rank": 13,
            "name": "Gemini 3.1 Flash Image (nano-banana-2, Web Search)",
            "provider": "Google",
            "score": 1266,
            "ci": "1260–1271",
            "extra": "28,206 票",
            "modelId": "gemini-3.1-flash-image-nano-banana-2-web-search"
          },
          {
            "rank": 14,
            "name": "MAI-Image-2.5",
            "provider": "Microsoft",
            "score": 1259,
            "ci": "1253–1265",
            "extra": "21,694 票",
            "modelId": "mai-image-2.5"
          },
          {
            "rank": 15,
            "name": "Muse Image",
            "provider": "Meta",
            "score": 1256,
            "ci": "1250–1262",
            "extra": "20,271 票",
            "modelId": "muse-image"
          }
        ],
        "notes": [
          "官网显示 2026-11-21，官方数据集记录的发布日期为 2026-11-20。"
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "aa-t2i",
        "category": "image",
        "title": "生图",
        "label": "Artificial Analysis 生图（AA-Image-T2I v2.1）",
        "source": {
          "name": "Artificial Analysis",
          "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image"
        },
        "coverage": "收录官方榜单 15 条（完整榜 116 条）",
        "method": "验证评审员双相同提示的出图并投票，拟合 Elo。官方方法论要求公开 serverless API。名次区间与 95% 置信区间见官方表。与 LMArena Art 分榜口径不同，得分不可加总。",
        "rows": [
          {
            "rank": 1,
            "name": "GPT Image 2.6 Sunburst (max)",
            "provider": "OpenAI",
            "score": 1266,
            "modelId": "gpt-image-2.6-sunburst",
            "rankRange": "1",
            "ci": "1252–1280",
            "extra": "5,622 次比较"
          },
          {
            "rank": 2,
            "name": "GPT Image 2.5 Sunburst (max)",
            "provider": "OpenAI",
            "score": 1230,
            "modelId": "gpt-image-2.5-sunburst",
            "rankRange": "2–4",
            "ci": "1220–1240",
            "extra": "13,965 次比较"
          },
          {
            "rank": 3,
            "name": "GPT Image 2.6 Flare (max)",
            "provider": "OpenAI",
            "score": 1227,
            "modelId": "gpt-image-2.6-flare",
            "rankRange": "2–4",
            "ci": "1215–1239",
            "extra": "7,495 次比较"
          },
          {
            "rank": 4,
            "name": "MAI-Image-2.7",
            "provider": "Microsoft",
            "score": 1216,
            "modelId": "mai-image-2.7",
            "rankRange": "3–5",
            "ci": "1202–1230",
            "extra": "5,275 次比较"
          },
          {
            "rank": 5,
            "name": "GPT Image 2.5 Flare (max)",
            "provider": "OpenAI",
            "score": 1212,
            "modelId": "gpt-image-2.5-flare",
            "rankRange": "4–5",
            "ci": "1202–1222",
            "extra": "13,331 次比较"
          },
          {
            "rank": 6,
            "name": "GPT Image 2 (high)",
            "provider": "OpenAI",
            "score": 1197,
            "modelId": "gpt-image-2",
            "rankRange": "6",
            "ci": "1186–1208",
            "extra": "13,771 次比较"
          },
          {
            "rank": 7,
            "name": "Kling Image 4.0",
            "provider": "Kuaishou",
            "score": 1181,
            "modelId": "kling-image-4.0",
            "rankRange": "7–9",
            "ci": "1169–1193",
            "extra": "5,833 次比较"
          },
          {
            "rank": 8,
            "name": "Nano Banana 2.1",
            "provider": "Google",
            "score": 1174,
            "modelId": "nano-banana-2.1",
            "rankRange": "7–10",
            "ci": "1163–1185",
            "extra": "7,090 次比较"
          },
          {
            "rank": 9,
            "name": "Grok Imagine Image 2.0",
            "provider": "xAI",
            "score": 1169,
            "modelId": "grok-imagine-image-2.0",
            "rankRange": "7–11",
            "ci": "1157–1181",
            "extra": "8,328 次比较"
          },
          {
            "rank": 10,
            "name": "MAI-Image-2.6",
            "provider": "Microsoft",
            "score": 1166,
            "modelId": "mai-image-2.6",
            "rankRange": "8–12",
            "ci": "1155–1177",
            "extra": "9,329 次比较"
          },
          {
            "rank": 11,
            "name": "MAI-Image-2.7-Flash",
            "provider": "Microsoft",
            "score": 1161,
            "modelId": "mai-image-2.7-flash",
            "rankRange": "9–12",
            "ci": "1149–1173",
            "extra": "6,232 次比较"
          },
          {
            "rank": 12,
            "name": "Canva Craft",
            "provider": "Canva",
            "score": 1157,
            "modelId": "canva-craft",
            "rankRange": "9–13",
            "ci": "1145–1169",
            "extra": "5,624 次比较"
          },
          {
            "rank": 13,
            "name": "Nano Banana 2 (Gemini 3.1 Flash Image)",
            "provider": "Google",
            "score": 1145,
            "modelId": "nano-banana-2",
            "rankRange": "12–14",
            "ci": "1135–1155",
            "extra": "16,960 次比较"
          },
          {
            "rank": 14,
            "name": "Seedream 5.5",
            "provider": "ByteDance",
            "score": 1134,
            "modelId": "seedream-5.5",
            "rankRange": "13–17",
            "ci": "1122–1146",
            "extra": "5,540 次比较"
          },
          {
            "rank": 15,
            "name": "Muse Image",
            "provider": "Meta",
            "score": 1127,
            "modelId": "muse-image",
            "rankRange": "14–19",
            "ci": "1116–1138",
            "extra": "9,407 次比较"
          }
        ],
        "sourceVersion": "v2.1",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "lmarena-edit",
        "category": "edit",
        "title": "单图编辑",
        "label": "LMArena 单图改图",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/image/image-edit/single-image",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/image_edit/latest"
        },
        "officialDate": "2026-11-16",
        "coverage": "官方可见前 15 名，非全榜（官方页标注 64 个模型、32,025,912 票）",
        "method": "单图编辑对抗榜。官方页日期是 2026-11-16，早于本页其他多数榜单，不能当成与 11 月 21–23 日榜单同一时点的快照。",
        "notes": [
          "区间与单模型票数来自 Arena 官方数据集。官网显示 2026-11-16，数据集记录的发布日期为 2026-11-17。"
        ],
        "rows": [
          {
            "rank": 1,
            "name": "GPT-Image-2.5 Sunburst",
            "provider": "OpenAI",
            "score": 1519,
            "ci": "1514–1523",
            "extra": "140,743 票",
            "modelId": "gpt-image-2.5-sunburst"
          },
          {
            "rank": 2,
            "name": "GPT-Image-2.5 Flare",
            "provider": "OpenAI",
            "score": 1484,
            "ci": "1479–1488",
            "extra": "137,820 票",
            "modelId": "gpt-image-2.5-flare"
          },
          {
            "rank": 3,
            "name": "GPT-Image-2.6 Sunburst (Medium)",
            "provider": "OpenAI",
            "score": 1481,
            "ci": "1474–1488",
            "extra": "16,881 票",
            "modelId": "gpt-image-2.6-sunburst"
          },
          {
            "rank": 4,
            "name": "MAI-Image-2.7",
            "provider": "Microsoft",
            "score": 1475,
            "ci": "1464–1487",
            "extra": "3,007 票",
            "modelId": "mai-image-2.7"
          },
          {
            "rank": 5,
            "name": "GPT-Image-2 (Medium)",
            "provider": "OpenAI",
            "score": 1462,
            "ci": "1459–1464",
            "extra": "371,930 票",
            "modelId": "gpt-image-2"
          },
          {
            "rank": 6,
            "name": "GPT-Image-2.6 Flare (Medium)",
            "provider": "OpenAI",
            "score": 1461,
            "ci": "1454–1467",
            "extra": "16,830 票",
            "modelId": "gpt-image-2.6-flare"
          },
          {
            "rank": 7,
            "name": "Grok Imagine Image 2.0",
            "provider": "xAI",
            "score": 1437,
            "ci": "1432–1443",
            "extra": "33,908 票",
            "modelId": "grok-imagine-image-2.0"
          },
          {
            "rank": 8,
            "name": "MAI-Image-2.6",
            "provider": "Microsoft",
            "score": 1427,
            "ci": "1423–1432",
            "extra": "82,671 票",
            "modelId": "mai-image-2.6"
          },
          {
            "rank": 9,
            "name": "Gemini Nano Banana 2.1",
            "provider": "Google",
            "score": 1427,
            "ci": "1421–1433",
            "extra": "12,041 票",
            "modelId": "nano-banana-2.1"
          },
          {
            "rank": 10,
            "name": "Grok Imagine Image 2.0 (20260801)",
            "provider": "xAI",
            "score": 1419,
            "ci": "1415–1423",
            "extra": "144,482 票",
            "modelId": "grok-imagine-image-2.0-20260801"
          },
          {
            "rank": 11,
            "name": "Krea 3 Ultra",
            "provider": "Krea",
            "score": 1412,
            "ci": "1400–1423",
            "extra": "2,625 票",
            "modelId": "krea-3-ultra"
          },
          {
            "rank": 12,
            "name": "MAI-Image-2.5",
            "provider": "Microsoft",
            "score": 1400,
            "ci": "1397–1404",
            "extra": "183,259 票",
            "modelId": "mai-image-2.5"
          },
          {
            "rank": 13,
            "name": "Muse Image",
            "provider": "Meta",
            "score": 1400,
            "ci": "1396–1404",
            "extra": "211,112 票",
            "modelId": "muse-image"
          },
          {
            "rank": 14,
            "name": "Seedream 5.0 Pro",
            "provider": "ByteDance",
            "score": 1392,
            "ci": "1389–1395",
            "extra": "358,335 票",
            "modelId": "seedream-5.0-pro"
          },
          {
            "rank": 15,
            "name": "Grok Imagine Image (Quality, 20260519)",
            "provider": "xAI",
            "score": 1391,
            "ci": "1386–1397",
            "extra": "37,096 票",
            "modelId": "grok-imagine-image-quality-20260519"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "arena-multi-image-edit",
        "category": "edit",
        "title": "多图编辑",
        "label": "Arena · 多图编辑",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/image/image-edit/multi-image",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/image_edit/latest"
        },
        "officialDate": "2026-11-16",
        "coverage": "官方前 15 名（官方数据集 48 条，网页 9,699,821 票）",
        "method": "以多张参考图作为输入进行编辑。 名次、得分及置信区间取自 Arena 官方数据集，得分四舍五入为整数。",
        "rows": [
          {
            "rank": 1,
            "name": "GPT-Image-2.5 Sunburst",
            "provider": "OpenAI",
            "score": 1527,
            "ci": "1522–1532",
            "extra": "70,812 票",
            "modelId": "gpt-image-2.5-sunburst"
          },
          {
            "rank": 2,
            "name": "GPT-Image-2.5 Flare",
            "provider": "OpenAI",
            "score": 1475,
            "ci": "1471–1480",
            "extra": "69,942 票",
            "modelId": "gpt-image-2.5-flare"
          },
          {
            "rank": 3,
            "name": "MAI-Image-2.7",
            "provider": "Microsoft",
            "score": 1458,
            "ci": "1448–1468",
            "extra": "3,647 票",
            "modelId": "mai-image-2.7"
          },
          {
            "rank": 4,
            "name": "GPT-Image-2 (Medium)",
            "provider": "OpenAI",
            "score": 1455,
            "ci": "1452–1458",
            "extra": "167,372 票",
            "modelId": "gpt-image-2"
          },
          {
            "rank": 5,
            "name": "GPT-Image-2.6 Flare (Medium)",
            "provider": "OpenAI",
            "score": 1442,
            "ci": "1434–1449",
            "extra": "10,635 票",
            "modelId": "gpt-image-2.6-flare"
          },
          {
            "rank": 6,
            "name": "Gemini Nano Banana 2.1",
            "provider": "Google",
            "score": 1432,
            "ci": "1425–1438",
            "extra": "9,631 票",
            "modelId": "nano-banana-2.1"
          },
          {
            "rank": 7,
            "name": "Krea 3 Ultra",
            "provider": "Krea",
            "score": 1431,
            "ci": "1423–1438",
            "extra": "11,506 票",
            "modelId": "krea-3-ultra"
          },
          {
            "rank": 8,
            "name": "Seedream 5.0 Pro",
            "provider": "ByteDance",
            "score": 1412,
            "ci": "1408–1415",
            "extra": "119,364 票",
            "modelId": "seedream-5.0-pro"
          },
          {
            "rank": 9,
            "name": "Muse Image",
            "provider": "Meta",
            "score": 1400,
            "ci": "1396–1404",
            "extra": "129,822 票",
            "modelId": "muse-image"
          },
          {
            "rank": 10,
            "name": "Gemini 3.1 Flash Image (nano-banana-2, Web Search)",
            "provider": "Google",
            "score": 1372,
            "ci": "1369–1375",
            "extra": "146,492 票",
            "modelId": "gemini-3.1-flash-image-nano-banana-2-web-search"
          },
          {
            "rank": 11,
            "name": "MiniMax H3-Image",
            "provider": "MiniMax",
            "score": 1367,
            "ci": "1358–1375",
            "extra": "6,296 票",
            "modelId": "h3-image"
          },
          {
            "rank": 12,
            "name": "Gemini 3 Pro Image Preview (nano-banana-pro)",
            "provider": "Google",
            "score": 1366,
            "ci": "1362–1370",
            "extra": "293,627 票",
            "modelId": "nano-banana-pro"
          },
          {
            "rank": 13,
            "name": "Gemini 3 Pro Image (nano-banana-pro, 2K)",
            "provider": "Google",
            "score": 1364,
            "ci": "1361–1367",
            "extra": "278,901 票",
            "modelId": "gemini-3-pro-image-nano-banana-pro-2k"
          },
          {
            "rank": 14,
            "name": "ChatGPT Image Latest (High Fidelity, 20251216)",
            "provider": "OpenAI",
            "score": 1350,
            "ci": "1347–1354",
            "extra": "278,465 票",
            "modelId": "chatgpt-image-latest-high-fidelity-20251216"
          },
          {
            "rank": 15,
            "name": "Reve 2.0",
            "provider": "Reve",
            "score": 1346,
            "ci": "1339–1353",
            "extra": "9,927 票",
            "modelId": "reve-2.0"
          }
        ],
        "notes": [
          "官网显示 2026-11-16，官方数据集记录的发布日期为 2026-11-17。"
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "aa-edit",
        "category": "edit",
        "title": "改图",
        "label": "Artificial Analysis 改图（AA-Image-Editing v2.1）",
        "source": {
          "name": "Artificial Analysis",
          "url": "https://artificialanalysis.ai/image/leaderboard/editing"
        },
        "coverage": "收录官方榜单 17 条（完整榜 86 条）",
        "method": "按文字指令修改参考图，验证评审双盲投票得 Elo。与生图榜独立计分。名次区间与 95% 置信区间见官方表；前排几名区间重叠较多。",
        "notes": [
          "下表另列官方第 24 名 Grok Imagine Image 2.0；第 17–23 名存在于原榜，本页不展开，也不把第 24 名重排为紧接的第 17 名。同榜还有 grok-imagine-image-quality、grok-imagine-image 等变体，不与 2.0 合并。"
        ],
        "rows": [
          {
            "rank": 1,
            "name": "MAI-Image-2.7",
            "provider": "Microsoft",
            "score": 1218,
            "modelId": "mai-image-2.7",
            "rankRange": "1–3",
            "ci": "1204–1232",
            "extra": "5,709 次比较"
          },
          {
            "rank": 2,
            "name": "GPT Image 2.6 Sunburst (max)",
            "provider": "OpenAI",
            "score": 1211,
            "modelId": "gpt-image-2.6-sunburst",
            "rankRange": "1–4",
            "ci": "1198–1224",
            "extra": "6,817 次比较"
          },
          {
            "rank": 3,
            "name": "GPT Image 2.6 Flare (max)",
            "provider": "OpenAI",
            "score": 1204,
            "modelId": "gpt-image-2.6-flare",
            "rankRange": "2–4",
            "ci": "1191–1217",
            "extra": "7,044 次比较"
          },
          {
            "rank": 4,
            "name": "GPT Image 2.5 Sunburst (max)",
            "provider": "OpenAI",
            "score": 1201,
            "modelId": "gpt-image-2.5-sunburst",
            "rankRange": "2–4",
            "ci": "1190–1212",
            "extra": "19,214 次比较"
          },
          {
            "rank": 5,
            "name": "GPT Image 2.5 Flare (max)",
            "provider": "OpenAI",
            "score": 1186,
            "modelId": "gpt-image-2.5-flare",
            "rankRange": "5–7",
            "ci": "1175–1197",
            "extra": "20,102 次比较"
          },
          {
            "rank": 6,
            "name": "Kling Image 4.0",
            "provider": "Kuaishou",
            "score": 1185,
            "modelId": "kling-image-4.0",
            "rankRange": "5–7",
            "ci": "1172–1198",
            "extra": "5,901 次比较"
          },
          {
            "rank": 7,
            "name": "MAI-Image-2.7-Flash",
            "provider": "Microsoft",
            "score": 1179,
            "modelId": "mai-image-2.7-flash",
            "rankRange": "5–7",
            "ci": "1166–1192",
            "extra": "6,135 次比较"
          },
          {
            "rank": 8,
            "name": "Seedream 5.5",
            "provider": "ByteDance",
            "score": 1158,
            "modelId": "seedream-5.5",
            "rankRange": "8–11",
            "ci": "1145–1171",
            "extra": "5,362 次比较"
          },
          {
            "rank": 9,
            "name": "Krea 3 (Ultra)",
            "provider": "Krea",
            "score": 1154,
            "modelId": "krea-3-ultra",
            "rankRange": "8–12",
            "ci": "1141–1167",
            "extra": "6,435 次比较"
          },
          {
            "rank": 10,
            "name": "Nano Banana 2.1",
            "provider": "Google",
            "score": 1152,
            "modelId": "nano-banana-2.1",
            "rankRange": "8–13",
            "ci": "1140–1164",
            "extra": "7,873 次比较"
          },
          {
            "rank": 11,
            "name": "MAI-Image-2.6",
            "provider": "Microsoft",
            "score": 1151,
            "modelId": "mai-image-2.6",
            "rankRange": "8–13",
            "ci": "1140–1162",
            "extra": "17,649 次比较"
          },
          {
            "rank": 12,
            "name": "MAI-Image-2.6-Flash",
            "provider": "Microsoft",
            "score": 1146,
            "modelId": "mai-image-2.6-flash",
            "rankRange": "9–14",
            "ci": "1134–1158",
            "extra": "11,724 次比较"
          },
          {
            "rank": 13,
            "name": "GPT Image 2 (high)",
            "provider": "OpenAI",
            "score": 1141,
            "modelId": "gpt-image-2",
            "rankRange": "11–16",
            "ci": "1129–1153",
            "extra": "15,466 次比较"
          },
          {
            "rank": 14,
            "name": "H3-Image",
            "provider": "MiniMax",
            "score": 1135,
            "modelId": "h3-image",
            "rankRange": "12–21",
            "ci": "1120–1150",
            "extra": "3,512 次比较"
          },
          {
            "rank": 15,
            "name": "Seedream 5.0 Pro",
            "provider": "ByteDance",
            "score": 1133,
            "modelId": "seedream-5.0-pro",
            "rankRange": "13–20",
            "ci": "1121–1145",
            "extra": "14,357 次比较"
          },
          {
            "rank": 16,
            "name": "H3-Image Highspeed",
            "provider": "MiniMax",
            "score": 1132,
            "modelId": "h3-image-highspeed",
            "rankRange": "12–22",
            "ci": "1117–1147",
            "extra": "3,533 次比较"
          },
          {
            "rank": 17,
            "name": "Muse Image",
            "provider": "Meta",
            "score": 1130,
            "modelId": "muse-image",
            "rankRange": "14–21",
            "ci": "1119–1141",
            "extra": "14,327 次比较"
          }
        ],
        "sourceVersion": "v2.1",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "arena-t2v",
        "category": "video",
        "title": "文生视频",
        "label": "Arena · 文生视频",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/video/text-to-video",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_to_video/latest"
        },
        "officialDate": "2026-11-08",
        "coverage": "官方前 15 名（官方数据集 50 条，网页 891,840 票）",
        "method": "用文字提示生成视频的用户偏好对抗。 名次、得分及置信区间取自 Arena 官方数据集，得分四舍五入为整数。",
        "rows": [
          {
            "rank": 1,
            "name": "Gemini Omni 1.2 Flash",
            "provider": "Google",
            "score": 1540,
            "ci": "1524–1556",
            "extra": "1,714 票",
            "modelId": "gemini-omni-1.2-flash"
          },
          {
            "rank": 2,
            "name": "Gemini Omni 1.1 Flash",
            "provider": "Google",
            "score": 1513,
            "ci": "1498–1528",
            "extra": "1,792 票",
            "modelId": "gemini-omni-1.1-flash"
          },
          {
            "rank": 3,
            "name": "gemini-omni-flash",
            "provider": "Google",
            "score": 1509,
            "ci": "1501–1518",
            "extra": "46,707 票",
            "modelId": "gemini-omni-flash"
          },
          {
            "rank": 4,
            "name": "FLUX 3 Video",
            "provider": "Black Forest Labs",
            "score": 1491,
            "ci": "1474–1508",
            "extra": "1,314 票",
            "modelId": "flux-3-video"
          },
          {
            "rank": 5,
            "name": "Grok Imagine Video 1.5",
            "provider": "xAI",
            "score": 1488,
            "ci": "1469–1506",
            "extra": "1,249 票",
            "modelId": "grok-imagine-video-1.5"
          },
          {
            "rank": 6,
            "name": "Dreamina Seedance 2.0 (720p)",
            "provider": "ByteDance",
            "score": 1483,
            "ci": "1476–1491",
            "extra": "72,137 票",
            "modelId": "dreamina-seedance-2.0-720p"
          },
          {
            "rank": 7,
            "name": "Dreamina Seedance 2.5 (720p)",
            "provider": "ByteDance",
            "score": 1479,
            "ci": "1471–1488",
            "extra": "25,421 票",
            "modelId": "dreamina-seedance-2.5-720p"
          },
          {
            "rank": 8,
            "name": "Wan 3.0",
            "provider": "Alibaba",
            "score": 1476,
            "ci": "1465–1488",
            "extra": "3,060 票",
            "modelId": "wan-3.0"
          },
          {
            "rank": 9,
            "name": "SkyReels V4",
            "provider": "Skywork AI",
            "score": 1459,
            "ci": "1440–1477",
            "extra": "1,060 票",
            "modelId": "skyreels-v4"
          },
          {
            "rank": 10,
            "name": "Muse Video",
            "provider": "Meta",
            "score": 1457,
            "ci": "1443–1472",
            "extra": "2,225 票",
            "modelId": "muse-video"
          },
          {
            "rank": 11,
            "name": "MiniMax H3",
            "provider": "MiniMax",
            "score": 1456,
            "ci": "1448–1464",
            "extra": "29,257 票",
            "modelId": "minimax-h3"
          },
          {
            "rank": 12,
            "name": "HappyHorse 1.0",
            "provider": "Aorizon",
            "score": 1429,
            "ci": "1416–1441",
            "extra": "22,896 票",
            "modelId": "happyhorse-1.0"
          },
          {
            "rank": 13,
            "name": "Sora 2 Pro",
            "provider": "OpenAI",
            "score": 1367,
            "ci": "1360–1374",
            "extra": "55,965 票",
            "modelId": "sora-2-pro"
          },
          {
            "rank": 14,
            "name": "Veo 3.1 (Audio)",
            "provider": "Google",
            "score": 1363,
            "ci": "1349–1378",
            "extra": "13,790 票",
            "modelId": "veo-3.1-audio"
          },
          {
            "rank": 15,
            "name": "Veo 3.1 (Audio, 1080p)",
            "provider": "Google",
            "score": 1363,
            "ci": "1352–1373",
            "extra": "25,636 票",
            "modelId": "veo-3.1-audio-1080p"
          }
        ],
        "notes": [
          "官网显示 2026-11-08，官方数据集记录的发布日期为 2026-11-09。"
        ],
        "carriedForward": {
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-08 的当前前 15 名顺序已经变化及部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        }
      },
      {
        "id": "arena-i2v",
        "category": "video",
        "title": "图生视频",
        "label": "Arena · 图生视频",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/video/image-to-video",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/image_to_video/latest"
        },
        "officialDate": "2026-11-08",
        "coverage": "官方前 15 名（官方数据集 50 条，网页 2,505,296 票）",
        "method": "从参考图生成视频的用户偏好对抗。官方排名包含标有 Audio 的模型版本，榜页没有按音轨拆分。 名次、得分及置信区间取自 Arena 官方数据集，得分四舍五入为整数。",
        "rows": [
          {
            "rank": 1,
            "name": "Gemini Omni 1.2 Flash",
            "provider": "Google",
            "score": 1503,
            "ci": "1491–1515",
            "extra": "2,666 票",
            "modelId": "gemini-omni-1.2-flash"
          },
          {
            "rank": 2,
            "name": "Dreamina Seedance 2.5 (720p)",
            "provider": "ByteDance",
            "score": 1494,
            "ci": "1486–1502",
            "extra": "42,724 票",
            "modelId": "dreamina-seedance-2.5-720p"
          },
          {
            "rank": 3,
            "name": "MiniMax H3",
            "provider": "MiniMax",
            "score": 1493,
            "ci": "1488–1499",
            "extra": "121,481 票",
            "modelId": "minimax-h3"
          },
          {
            "rank": 4,
            "name": "Gemini Omni 1.1 Flash",
            "provider": "Google",
            "score": 1487,
            "ci": "1476–1498",
            "extra": "3,725 票",
            "modelId": "gemini-omni-1.1-flash"
          },
          {
            "rank": 5,
            "name": "Wan 3.0",
            "provider": "Alibaba",
            "score": 1482,
            "ci": "1471–1493",
            "extra": "3,437 票",
            "modelId": "wan-3.0"
          },
          {
            "rank": 6,
            "name": "Dreamina Seedance 2.0 (720p)",
            "provider": "ByteDance",
            "score": 1480,
            "ci": "1473–1487",
            "extra": "148,231 票",
            "modelId": "dreamina-seedance-2.0-720p"
          },
          {
            "rank": 7,
            "name": "SkyReels V4",
            "provider": "Skywork AI",
            "score": 1475,
            "ci": "1460–1491",
            "extra": "1,542 票",
            "modelId": "skyreels-v4"
          },
          {
            "rank": 8,
            "name": "gemini-omni-flash",
            "provider": "Google",
            "score": 1463,
            "ci": "1457–1468",
            "extra": "136,190 票",
            "modelId": "gemini-omni-flash"
          },
          {
            "rank": 9,
            "name": "HiDream-O1-Video-1.0",
            "provider": "HiDream",
            "score": 1458,
            "ci": "1449–1466",
            "extra": "25,149 票",
            "modelId": "hidream-o1-video-1.0"
          },
          {
            "rank": 10,
            "name": "Grok Imagine Video 1.5 (720p)",
            "provider": "xAI",
            "score": 1453,
            "ci": "1449–1458",
            "extra": "197,120 票",
            "modelId": "grok-imagine-video-1.5-720p"
          },
          {
            "rank": 11,
            "name": "FLUX 3 Video (20260811)",
            "provider": "Black Forest Labs",
            "score": 1451,
            "ci": "1446–1457",
            "extra": "84,298 票",
            "modelId": "flux-3-video-20260811"
          },
          {
            "rank": 12,
            "name": "HappyHorse 1.0",
            "provider": "Aorizon",
            "score": 1443,
            "ci": "1433–1453",
            "extra": "73,331 票",
            "modelId": "happyhorse-1.0"
          },
          {
            "rank": 13,
            "name": "Wan 2.7",
            "provider": "Alibaba",
            "score": 1427,
            "ci": "1421–1433",
            "extra": "108,756 票",
            "modelId": "wan-2.7"
          },
          {
            "rank": 14,
            "name": "Grok Imagine Video (720p)",
            "provider": "xAI",
            "score": 1411,
            "ci": "1407–1415",
            "extra": "624,829 票",
            "modelId": "grok-imagine-video-720p"
          },
          {
            "rank": 15,
            "name": "Veo 3.1 (Audio)",
            "provider": "Google",
            "score": 1399,
            "ci": "1388–1409",
            "extra": "25,246 票",
            "modelId": "veo-3.1-audio"
          }
        ],
        "notes": [
          "官网显示 2026-11-08，官方数据集记录的发布日期为 2026-11-09。"
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "aa-t2v",
        "category": "video",
        "title": "文生视频 · 有声",
        "label": "Artificial Analysis · 文生视频 · 有声",
        "source": {
          "name": "Artificial Analysis",
          "url": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
        },
        "coverage": "官方前 15 名（当前公开榜共 36 条）",
        "method": "文字生成带音频的视频。 人类评审逐对比较并计算 Elo，取官方当前默认有音频榜。",
        "rows": [
          {
            "rank": 1,
            "name": "Wan 3.0",
            "provider": "Alibaba",
            "score": 1175,
            "modelId": "wan-3.0",
            "rankRange": "1–3",
            "ci": "1163–1187",
            "extra": "9,201 次比较"
          },
          {
            "rank": 2,
            "name": "Utopai X",
            "provider": "Utopai Studios",
            "score": 1173,
            "modelId": "utopai-x",
            "rankRange": "1–3",
            "ci": "1161–1185",
            "extra": "8,573 次比较"
          },
          {
            "rank": 3,
            "name": "MiniMax H3 (768p)",
            "provider": "MiniMax",
            "score": 1164,
            "modelId": "minimax-h3-768p",
            "rankRange": "2–5",
            "ci": "1152–1176",
            "extra": "9,362 次比较"
          },
          {
            "rank": 4,
            "name": "Hyperflow H3",
            "provider": "Video Rebirth",
            "score": 1156,
            "modelId": "hyperflow-h3",
            "rankRange": "3–10",
            "ci": "1143–1169",
            "extra": "5,994 次比较"
          },
          {
            "rank": 5,
            "name": "Dreamina Seedance 2.5",
            "provider": "ByteDance",
            "score": 1154,
            "modelId": "seedance-2.5",
            "rankRange": "3–10",
            "ci": "1142–1166",
            "extra": "9,260 次比较"
          },
          {
            "rank": 6,
            "name": "Gemini Omni Flash 1.2",
            "provider": "Google",
            "score": 1152,
            "modelId": "gemini-omni-1.2-flash",
            "rankRange": "4–11",
            "ci": "1139–1165",
            "extra": "6,698 次比较"
          },
          {
            "rank": 7,
            "name": "MAGI-2",
            "provider": "Sand.ai",
            "score": 1150,
            "modelId": "magi-2",
            "rankRange": "4–12",
            "ci": "1137–1163",
            "extra": "5,441 次比较"
          },
          {
            "rank": 8,
            "name": "FLUX 3 Max",
            "provider": "Fal",
            "score": 1150,
            "modelId": "flux-3-max",
            "rankRange": "4–12",
            "ci": "1137–1163",
            "extra": "5,655 次比较"
          },
          {
            "rank": 9,
            "name": "HeyGen Video 1",
            "provider": "HeyGen",
            "score": 1150,
            "modelId": "heygen-video-1",
            "rankRange": "4–11",
            "ci": "1138–1162",
            "extra": "8,325 次比较"
          },
          {
            "rank": 10,
            "name": "MiniMax H3 Max",
            "provider": "Fal",
            "score": 1145,
            "modelId": "minimax-h3-max",
            "rankRange": "5–13",
            "ci": "1132–1158",
            "extra": "5,660 次比较"
          },
          {
            "rank": 11,
            "name": "Kling 4.0",
            "provider": "KlingAI",
            "score": 1144,
            "modelId": "kling-4.0",
            "rankRange": "5–14",
            "ci": "1129–1159",
            "extra": "3,895 次比较"
          },
          {
            "rank": 12,
            "name": "FLUX 3",
            "provider": "Black Forest Labs",
            "score": 1138,
            "modelId": "flux-3",
            "rankRange": "9–15",
            "ci": "1126–1150",
            "extra": "8,347 次比较"
          },
          {
            "rank": 13,
            "name": "SkyReels V4",
            "provider": "Skywork AI",
            "score": 1136,
            "modelId": "skyreels-v4",
            "rankRange": "10–16",
            "ci": "1123–1149",
            "extra": "6,636 次比较"
          },
          {
            "rank": 14,
            "name": "Dreamina Seedance 2.0",
            "provider": "ByteDance",
            "score": 1135,
            "modelId": "seedance-2.0",
            "rankRange": "10–16",
            "ci": "1123–1147",
            "extra": "8,302 次比较"
          },
          {
            "rank": 15,
            "name": "P-Video-2-Pro",
            "provider": "Pruna AI",
            "score": 1129,
            "modelId": "p-video-2-pro",
            "rankRange": "12–18",
            "ci": "1116–1142",
            "extra": "5,216 次比较"
          }
        ],
        "sourceVersion": "v2.1",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "aa-i2v",
        "category": "video",
        "title": "图生视频 · 有声",
        "label": "Artificial Analysis · 图生视频 · 有声",
        "source": {
          "name": "Artificial Analysis",
          "url": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
        },
        "coverage": "官方前 15 名（当前公开榜共 37 条）",
        "method": "根据参考图生成带音频的视频。 人类评审逐对比较并计算 Elo，取官方当前默认有音频榜。",
        "rows": [
          {
            "rank": 1,
            "name": "MAGI-2",
            "provider": "Sand.ai",
            "score": 1163,
            "modelId": "magi-2",
            "rankRange": "1–3",
            "ci": "1149–1177",
            "extra": "5,943 次比较"
          },
          {
            "rank": 2,
            "name": "Dreamina Seedance 2.5",
            "provider": "ByteDance",
            "score": 1158,
            "modelId": "seedance-2.5",
            "rankRange": "1–3",
            "ci": "1144–1172",
            "extra": "7,384 次比较"
          },
          {
            "rank": 3,
            "name": "Utopai X",
            "provider": "Utopai Studios",
            "score": 1148,
            "modelId": "utopai-x",
            "rankRange": "2–6",
            "ci": "1135–1161",
            "extra": "7,777 次比较"
          },
          {
            "rank": 4,
            "name": "Boreal-H3",
            "provider": "Creatify",
            "score": 1145,
            "modelId": "boreal-h3",
            "rankRange": "2–8",
            "ci": "1129–1161",
            "extra": "3,628 次比较"
          },
          {
            "rank": 5,
            "name": "Dreamina Seedance 2.0",
            "provider": "ByteDance",
            "score": 1140,
            "modelId": "seedance-2.0",
            "rankRange": "3–8",
            "ci": "1127–1153",
            "extra": "7,464 次比较"
          },
          {
            "rank": 6,
            "name": "Kling 4.0",
            "provider": "KlingAI",
            "score": 1139,
            "modelId": "kling-4.0",
            "rankRange": "3–9",
            "ci": "1123–1155",
            "extra": "3,681 次比较"
          },
          {
            "rank": 7,
            "name": "MiniMax H3 (768p)",
            "provider": "MiniMax",
            "score": 1135,
            "modelId": "minimax-h3-768p",
            "rankRange": "4–9",
            "ci": "1122–1148",
            "extra": "7,354 次比较"
          },
          {
            "rank": 8,
            "name": "Dreamina Seedance 2.5 Flash (720p)",
            "provider": "ByteDance",
            "score": 1135,
            "modelId": "seedance-2.5-flash-720p",
            "rankRange": "3–10",
            "ci": "1119–1151",
            "extra": "3,396 次比较"
          },
          {
            "rank": 9,
            "name": "SkyReels V4",
            "provider": "Skywork AI",
            "score": 1123,
            "modelId": "skyreels-v4",
            "rankRange": "7–14",
            "ci": "1109–1137",
            "extra": "5,873 次比较"
          },
          {
            "rank": 10,
            "name": "HeyGen Video 1",
            "provider": "HeyGen",
            "score": 1123,
            "modelId": "heygen-video-1",
            "rankRange": "8–14",
            "ci": "1110–1136",
            "extra": "7,343 次比较"
          },
          {
            "rank": 11,
            "name": "Hyperflow H3",
            "provider": "Video Rebirth",
            "score": 1120,
            "modelId": "hyperflow-h3",
            "rankRange": "8–15",
            "ci": "1107–1133",
            "extra": "7,644 次比较"
          },
          {
            "rank": 12,
            "name": "P-Video-2-Pro",
            "provider": "Pruna AI",
            "score": 1118,
            "modelId": "p-video-2-pro",
            "rankRange": "9–15",
            "ci": "1104–1132",
            "extra": "5,216 次比较"
          },
          {
            "rank": 13,
            "name": "MiniMax H3 Max",
            "provider": "Fal",
            "score": 1117,
            "modelId": "minimax-h3-max",
            "rankRange": "9–15",
            "ci": "1104–1130",
            "extra": "7,460 次比较"
          },
          {
            "rank": 14,
            "name": "Pika H3 Flex",
            "provider": "Pika Art",
            "score": 1116,
            "modelId": "pika-h3-flex",
            "rankRange": "9–15",
            "ci": "1102–1130",
            "extra": "5,370 次比较"
          },
          {
            "rank": 15,
            "name": "Wan 3.0",
            "provider": "Alibaba",
            "score": 1110,
            "modelId": "wan-3.0",
            "rankRange": "11–16",
            "ci": "1097–1123",
            "extra": "7,537 次比较"
          }
        ],
        "sourceVersion": "v2.1",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "openart-ads-video",
        "category": "video",
        "title": "商业广告",
        "label": "OpenArt Arena · Ads",
        "source": {
          "name": "OpenArt Arena",
          "url": "https://openart.ai/arena/leaderboard#board-ads-video",
          "detail": "https://openart.ai/arena/methodology#board-specific-criteria"
        },
        "sourceVersion": "v1.0",
        "coverage": "官方详情榜全部 11 条",
        "method": "创意专业人士逐项盲评两条广告视频，OpenArt 以 Bradley–Terry 模型计算各项分数，再按公布权重合成总分。通用视频能力占 30%，文字与标志的呈现准确性、产品与品牌一致性、产品真实感、场景与产品逻辑各占 17.5%。",
        "rows": [
          {
            "rank": 1,
            "name": "Seedance 2.5",
            "provider": "ByteDance",
            "modelId": "seedance-2.5",
            "score": 1072,
            "ci": "1056–1089",
            "rankRange": "1–1",
            "extra": "5,205 票"
          },
          {
            "rank": 2,
            "name": "Wan 3.0",
            "provider": "Alibaba",
            "modelId": "wan-3.0",
            "score": 1043,
            "ci": "1026–1062",
            "rankRange": "2–3",
            "extra": "5,181 票"
          },
          {
            "rank": 3,
            "name": "Seedance 2.0",
            "provider": "ByteDance",
            "modelId": "seedance-2.0",
            "score": 1031,
            "ci": "1012–1053",
            "rankRange": "2–3",
            "extra": "5,206 票"
          },
          {
            "rank": 4,
            "name": "Google Omni Flash",
            "provider": "Google",
            "modelId": "google-omni-flash",
            "score": 1010,
            "ci": "990–1029",
            "rankRange": "4–5",
            "extra": "5,189 票"
          },
          {
            "rank": 5,
            "name": "MiniMax H3",
            "provider": "MiniMax",
            "modelId": "minimax-h3",
            "score": 1000,
            "rankRange": "4–6",
            "extra": "5,202 票"
          },
          {
            "rank": 6,
            "name": "Seedance 2.0 Mini",
            "provider": "ByteDance",
            "modelId": "seedance-2.0-mini",
            "score": 990,
            "ci": "971–1009",
            "rankRange": "5–8",
            "extra": "5,210 票"
          },
          {
            "rank": 7,
            "name": "HappyHorse 1.1",
            "provider": "HappyHorse",
            "modelId": "happyhorse-1.1",
            "score": 981,
            "ci": "960–1000",
            "rankRange": "6–8",
            "extra": "5,164 票"
          },
          {
            "rank": 8,
            "name": "Flux 3 Video",
            "provider": "Black Forest Labs",
            "modelId": "flux-3-video",
            "score": 971,
            "ci": "951–992",
            "rankRange": "6–8",
            "extra": "5,229 票"
          },
          {
            "rank": 9,
            "name": "Grok Imagine 1.5",
            "provider": "xAI",
            "modelId": "grok-imagine-1.5",
            "score": 944,
            "ci": "924–965",
            "rankRange": "9–10",
            "extra": "5,186 票"
          },
          {
            "rank": 10,
            "name": "Kling 3.0 Omni",
            "provider": "Kuaishou",
            "modelId": "kling-3.0-omni",
            "score": 939,
            "ci": "918–958",
            "rankRange": "9–10",
            "extra": "5,178 票"
          },
          {
            "rank": 11,
            "name": "PixVerse V6",
            "provider": "PixVerse",
            "modelId": "pixverse-v6",
            "score": 910,
            "ci": "888–929",
            "rankRange": "11–11",
            "extra": "5,190 票"
          }
        ],
        "notes": [
          "MiniMax H3 为 1,000 分锚点，原榜未给出该条总分的置信区间。"
        ],
        "carriedForward": {
          "from": "2026-11-29T15-50Z",
          "reason": "本次核验聚焦 LMArena 网页 3D 应用榜。"
        }
      },
      {
        "id": "openart-film-video",
        "category": "video",
        "title": "影视视频",
        "label": "OpenArt Arena · 影视视频",
        "source": {
          "name": "OpenArt Arena",
          "url": "https://openart.ai/arena/leaderboard#board-film-video"
        },
        "coverage": "官方榜单全部 10 条",
        "method": "创作者与行业专家按该使用场景作两两偏好评审，采用 OpenArt Arena 公布的分数。",
        "rows": [
          {
            "rank": 1,
            "name": "Seedance 2.5",
            "provider": "ByteDance",
            "score": 1132,
            "modelId": "seedance-2.5"
          },
          {
            "rank": 2,
            "name": "Seedance 2.0",
            "provider": "ByteDance",
            "score": 1080,
            "modelId": "seedance-2.0"
          },
          {
            "rank": 3,
            "name": "Wan 3.0",
            "provider": "Alibaba",
            "score": 1039,
            "modelId": "wan-3.0"
          },
          {
            "rank": 4,
            "name": "Seedance 2.0 Mini",
            "provider": "ByteDance",
            "score": 1038,
            "modelId": "seedance-2.0-mini"
          },
          {
            "rank": 5,
            "name": "Google Omni Flash",
            "provider": "Google",
            "score": 1015,
            "modelId": "google-omni-flash"
          },
          {
            "rank": 6,
            "name": "MiniMax H3",
            "provider": "MiniMax",
            "score": 1000,
            "modelId": "minimax-h3"
          },
          {
            "rank": 7,
            "name": "Flux 3 Video",
            "provider": "Black Forest Labs",
            "score": 991,
            "modelId": "flux-3-video"
          },
          {
            "rank": 8,
            "name": "HappyHorse 1.1",
            "provider": "HappyHorse",
            "score": 977,
            "modelId": "happyhorse-1.1"
          },
          {
            "rank": 9,
            "name": "Kling 3.0 Omni",
            "provider": "Kuaishou",
            "score": 946,
            "modelId": "kling-3.0-omni"
          },
          {
            "rank": 10,
            "name": "Grok Imagine 1.5",
            "provider": "xAI",
            "score": 934,
            "modelId": "grok-imagine-1.5"
          }
        ],
        "sourceVersion": "v1.0",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "openart-motion-design-video",
        "category": "video",
        "title": "动态设计",
        "label": "OpenArt Arena · 动态设计",
        "source": {
          "name": "OpenArt Arena",
          "url": "https://openart.ai/arena/leaderboard#board-motion-design-video"
        },
        "coverage": "官方榜单全部 10 条",
        "method": "创作者与行业专家按该使用场景作两两偏好评审，采用 OpenArt Arena 公布的分数。",
        "rows": [
          {
            "rank": 1,
            "name": "Seedance 2.5",
            "provider": "ByteDance",
            "score": 1097,
            "modelId": "seedance-2.5"
          },
          {
            "rank": 2,
            "name": "Seedance 2.0",
            "provider": "ByteDance",
            "score": 1038,
            "modelId": "seedance-2.0"
          },
          {
            "rank": 3,
            "name": "Wan 3.0",
            "provider": "Alibaba",
            "score": 1030,
            "modelId": "wan-3.0"
          },
          {
            "rank": 4,
            "name": "Seedance 2.0 Mini",
            "provider": "ByteDance",
            "score": 1001,
            "modelId": "seedance-2.0-mini"
          },
          {
            "rank": 5,
            "name": "MiniMax H3",
            "provider": "MiniMax",
            "score": 1000,
            "modelId": "minimax-h3"
          },
          {
            "rank": 6,
            "name": "Google Omni Flash",
            "provider": "Google",
            "score": 993,
            "modelId": "google-omni-flash"
          },
          {
            "rank": 7,
            "name": "Flux 3 Video",
            "provider": "Black Forest Labs",
            "score": 950,
            "modelId": "flux-3-video"
          },
          {
            "rank": 8,
            "name": "HappyHorse 1.1",
            "provider": "HappyHorse",
            "score": 936,
            "modelId": "happyhorse-1.1"
          },
          {
            "rank": 9,
            "name": "Grok Imagine 1.5",
            "provider": "xAI",
            "score": 913,
            "modelId": "grok-imagine-1.5"
          },
          {
            "rank": 10,
            "name": "PixVerse V6",
            "provider": "PixVerse",
            "score": 885,
            "modelId": "pixverse-v6"
          }
        ],
        "sourceVersion": "v1.0",
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      },
      {
        "id": "arena-video-edit",
        "category": "video",
        "title": "视频编辑",
        "label": "Arena · 视频编辑",
        "source": {
          "name": "LMArena / arena.ai",
          "url": "https://arena.ai/leaderboard/video/video-edit",
          "detail": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/video_edit/latest"
        },
        "officialDate": "2026-11-10",
        "coverage": "官方前 12 名（官方数据集 12 条，网页 55,880 票）",
        "method": "以现有视频作为输入，按指令生成修改后的片段。 名次、得分及置信区间取自 Arena 官方数据集，得分四舍五入为整数。",
        "rows": [
          {
            "rank": 1,
            "name": "Wan 3.0",
            "provider": "Alibaba",
            "score": 1424,
            "ci": "1410–1437",
            "extra": "2,062 票",
            "modelId": "wan-3.0"
          },
          {
            "rank": 2,
            "name": "Dreamina Seedance 2.5 (720p)",
            "provider": "ByteDance",
            "score": 1419,
            "ci": "1407–1431",
            "extra": "5,227 票",
            "modelId": "dreamina-seedance-2.5-720p"
          },
          {
            "rank": 3,
            "name": "Gemini Omni 1.2 Flash",
            "provider": "Google",
            "score": 1396,
            "ci": "1379–1412",
            "extra": "1,167 票",
            "modelId": "gemini-omni-1.2-flash"
          },
          {
            "rank": 4,
            "name": "gemini-omni-flash",
            "provider": "Google",
            "score": 1380,
            "ci": "1369–1392",
            "extra": "5,052 票",
            "modelId": "gemini-omni-flash"
          },
          {
            "rank": 5,
            "name": "MiniMax H3",
            "provider": "MiniMax",
            "score": 1378,
            "ci": "1369–1388",
            "extra": "8,385 票",
            "modelId": "minimax-h3"
          },
          {
            "rank": 6,
            "name": "Dreamina Seedance 2.0 (720p)",
            "provider": "ByteDance",
            "score": 1368,
            "ci": "1357–1379",
            "extra": "7,388 票",
            "modelId": "dreamina-seedance-2.0-720p"
          },
          {
            "rank": 7,
            "name": "SkyReels V4",
            "provider": "Skywork AI",
            "score": 1364,
            "ci": "1343–1385",
            "extra": "697 票",
            "modelId": "skyreels-v4"
          },
          {
            "rank": 8,
            "name": "HappyHorse 1.0",
            "provider": "Aorizon",
            "score": 1306,
            "ci": "1292–1319",
            "extra": "3,253 票",
            "modelId": "happyhorse-1.0"
          },
          {
            "rank": 9,
            "name": "Kling O3 Pro",
            "provider": "Kuaishou",
            "score": 1266,
            "ci": "1257–1274",
            "extra": "14,611 票",
            "modelId": "kling-o3-pro"
          },
          {
            "rank": 10,
            "name": "Grok Imagine Video",
            "provider": "xAI",
            "score": 1250,
            "ci": "1241–1259",
            "extra": "18,726 票",
            "modelId": "grok-imagine-video"
          },
          {
            "rank": 11,
            "name": "Kling O1 Pro",
            "provider": "Kuaishou",
            "score": 1190,
            "ci": "1181–1198",
            "extra": "17,696 票",
            "modelId": "kling-o1-pro"
          },
          {
            "rank": 12,
            "name": "Runway Gen-4 Aleph",
            "provider": "Runway",
            "score": 1182,
            "ci": "1173–1190",
            "extra": "10,159 票",
            "modelId": "runway-gen-4-aleph"
          }
        ],
        "carriedForward": {
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      }
    ],
    "overview": {
      "version": 3,
      "policy": "每个方向选一张有公开排名、任务明确的代表榜。前端和文本采用各自的综合榜，3D 看浏览器中的 3D 应用，视频看参考图生成有声片段。前三沿用当期官方排序，分差只在同榜内计算，两项都有置信区间时标注是否重叠。",
      "revisionNote": "首页 3D 改用 LMArena 网页 3D 应用榜，覆盖真实用户请求的浏览器 3D 游戏、场景、模拟和应用。"
    }
  },
  "providers": {
    "Anthropic": {
      "asset": "assets/claude-brand.png",
      "alt": "Claude / Anthropic 品牌标识",
      "light": "#CC785C",
      "dark": "#E6A080"
    },
    "OpenAI": {
      "asset": "assets/openai-brand.png",
      "alt": "OpenAI 品牌标识",
      "light": "#169B7B",
      "dark": "#45C6A0"
    },
    "Google": {
      "asset": "assets/gemini-brand.png",
      "alt": "Google Gemini 品牌标识",
      "light": "#4285F4",
      "dark": "#81AAFF"
    },
    "Alibaba": {
      "asset": "assets/qwen-brand.png",
      "alt": "Qwen / Alibaba 品牌标识",
      "light": "#7C5CE0",
      "dark": "#AB96FA"
    },
    "xAI": {
      "asset": "assets/grok-brand.png",
      "alt": "Grok / xAI 品牌标识",
      "light": "#65778C",
      "dark": "#B5C6DD"
    },
    "Meta": {
      "asset": "assets/meta-brand.png",
      "alt": "Meta 品牌标识",
      "light": "#3479D9",
      "dark": "#76B5FF"
    },
    "Microsoft": {
      "asset": "assets/microsoft-brand.png",
      "alt": "Microsoft 品牌标识",
      "light": "#D88A17",
      "dark": "#F1B950"
    },
    "ByteDance": {
      "asset": "assets/bytedance-brand.png",
      "alt": "ByteDance 品牌标识",
      "light": "#209EBC",
      "dark": "#68CEE3"
    },
    "DeepSeek": {
      "asset": "assets/deepseek-brand.png",
      "alt": "DeepSeek 品牌标识",
      "light": "#536CEA",
      "dark": "#92A5FF"
    },
    "Moonshot": {
      "asset": "assets/kimi-brand.png",
      "alt": "Kimi / Moonshot 品牌标识",
      "light": "#528E2D",
      "dark": "#9BC770"
    },
    "MiniMax": {
      "asset": "assets/minimax-brand.png",
      "alt": "MiniMax 品牌标识",
      "light": "#CE5B85",
      "dark": "#F2A1BE"
    },
    "Kuaishou": {
      "asset": "assets/kling-brand.png",
      "alt": "Kling / Kuaishou 品牌标识",
      "light": "#638A25",
      "dark": "#ABD567"
    },
    "Krea": {
      "asset": "assets/krea-brand.png",
      "alt": "Krea 品牌标识",
      "light": "#79828B",
      "dark": "#B7C0C9"
    }
  },
  "history": [
    {
      "id": "2026-11-23T16-10Z",
      "checkedAt": "2026-11-24T01:10+09:00",
      "checkedBy": "Codex · 官方榜单与数据集核验",
      "summary": "首份核验快照收录 35 个榜单，覆盖前端、视觉设计、3D、文本、生图、改图和视频。",
      "baseline": true,
      "previousId": null,
      "boardCount": 35,
      "rowCount": 491,
      "modelCount": 159,
      "carriedForwardBoards": [],
      "carriedForwardDetails": [],
      "newModels": [],
      "counts": {
        "board-added": 0,
        "board-removed": 0,
        "board-updated": 0,
        "model-added": 0,
        "model-removed": 0,
        "model-moved": 0
      },
      "changes": []
    },
    {
      "id": "2026-11-24T19-05Z",
      "checkedAt": "2026-11-25T03:05:07+08:00",
      "checkedBy": "Codex · 官方榜单与数据集核验",
      "summary": "更新 16 个榜单的当前排名或分数，7 个无法完整读取当前分数的子榜沿用上期；其余 12 个榜单核验无实质变化。",
      "baseline": false,
      "previousId": "2026-11-23T16-10Z",
      "boardCount": 35,
      "rowCount": 495,
      "modelCount": 160,
      "carriedForwardBoards": [
        "webdev-games",
        "webdev-html",
        "webdev-react",
        "arena-image-webdev",
        "openart-graphic-design-image",
        "openart-film-video",
        "openart-motion-design-video"
      ],
      "carriedForwardDetails": [
        {
          "id": "webdev-games",
          "title": "游戏开发",
          "url": "https://arena.ai/leaderboard/code/webdev/gaming",
          "from": "2026-11-23T16-10Z",
          "reason": "官方页面可确认当前日期和前 15 名顺序，但本次动态页面未稳定提供全部分数、区间和票数；保留 2026-11-23T16-10Z 的完整行数据。"
        },
        {
          "id": "webdev-html",
          "title": "HTML",
          "url": "https://arena.ai/leaderboard/code/webdev/html",
          "from": "2026-11-23T16-10Z",
          "reason": "官方页面可确认当前日期和前 15 名顺序，但本次动态页面未稳定提供全部分数、区间和票数；保留 2026-11-23T16-10Z 的完整行数据。"
        },
        {
          "id": "webdev-react",
          "title": "React",
          "url": "https://arena.ai/leaderboard/code/webdev/react",
          "from": "2026-11-23T16-10Z",
          "reason": "官方页面可确认当前日期和前 15 名顺序，但本次动态页面未稳定提供全部分数、区间和票数；保留 2026-11-23T16-10Z 的完整行数据。"
        },
        {
          "id": "arena-image-webdev",
          "title": "截图转前端",
          "url": "https://arena.ai/leaderboard/code/image-to-webdev",
          "from": "2026-11-23T16-10Z",
          "reason": "官方页面可确认当前日期仍为 2026-11-20 和前 15 名顺序，但本次动态页面未稳定提供全部分数、区间和票数；保留上期完整行数据。"
        },
        {
          "id": "openart-graphic-design-image",
          "title": "平面设计偏好",
          "url": "https://openart.ai/arena/leaderboard#board-graphic-design-image",
          "from": "2026-11-23T16-10Z",
          "reason": "官方站点可访问且版本仍显示 v1.0，但本次页面的场景切换未提供可稳定读取的独立表格；保留上期该场景完整行数据。"
        },
        {
          "id": "openart-film-video",
          "title": "影视视频",
          "url": "https://openart.ai/arena/leaderboard#board-film-video",
          "from": "2026-11-23T16-10Z",
          "reason": "官方站点可访问且版本仍显示 v1.0，但本次页面的场景切换未提供可稳定读取的独立表格；保留上期该场景完整行数据。"
        },
        {
          "id": "openart-motion-design-video",
          "title": "动态设计",
          "url": "https://openart.ai/arena/leaderboard#board-motion-design-video",
          "from": "2026-11-23T16-10Z",
          "reason": "官方站点可访问且版本仍显示 v1.0，但本次页面的场景切换未提供可稳定读取的独立表格；保留上期该场景完整行数据。"
        }
      ],
      "newModels": [
        {
          "modelId": "seedance-2.5-flash-720p",
          "name": "Dreamina Seedance 2.5 Flash (720p)",
          "provider": "ByteDance"
        }
      ],
      "counts": {
        "board-added": 0,
        "board-removed": 0,
        "board-updated": 22,
        "model-added": 7,
        "model-removed": 3,
        "model-moved": 150
      },
      "changes": [
        {
          "type": "board-updated",
          "boardId": "webdev-overall",
          "boardTitle": "Arena WebDev 综合榜",
          "field": "officialDate",
          "from": "2026-11-22",
          "to": "2026-11-23"
        },
        {
          "type": "board-updated",
          "boardId": "webdev-overall",
          "boardTitle": "Arena WebDev 综合榜",
          "field": "method",
          "from": "双盲对抗：两个模型按同一提示生成 Web 应用，投票后按 Bradley-Terry 得分。官方页标注 1,044,803 票。不同努力档位（如 xHigh 与 High）按官方分行保留。",
          "to": "双盲对抗：两个模型按同一提示生成 Web 应用，投票后按 Bradley-Terry 得分。官方页标注 1,047,754 票。不同努力档位（如 xHigh 与 High）按官方分行保留。"
        },
        {
          "type": "model-moved",
          "boardId": "webdev-overall",
          "boardTitle": "Arena WebDev 综合榜",
          "modelId": "claude-sonnet-5.5-xhigh",
          "name": "Claude Sonnet 5.5 (xHigh)",
          "provider": "Anthropic",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1772,
            "to": 1773
          }
        },
        {
          "type": "model-moved",
          "boardId": "webdev-overall",
          "boardTitle": "Arena WebDev 综合榜",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon (xHigh)",
          "provider": "Google",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1766,
            "to": 1765
          }
        },
        {
          "type": "model-moved",
          "boardId": "webdev-overall",
          "boardTitle": "Arena WebDev 综合榜",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra (Max)",
          "provider": "OpenAI",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1759,
            "to": 1761
          }
        },
        {
          "type": "model-moved",
          "boardId": "webdev-overall",
          "boardTitle": "Arena WebDev 综合榜",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol (Max)",
          "provider": "OpenAI",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1744,
            "to": 1745
          }
        },
        {
          "type": "model-moved",
          "boardId": "webdev-overall",
          "boardTitle": "Arena WebDev 综合榜",
          "modelId": "muse-wonder-full",
          "name": "Muse Wonder Full (Max)",
          "provider": "Meta",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1723,
            "to": 1724
          }
        },
        {
          "type": "model-moved",
          "boardId": "webdev-overall",
          "boardTitle": "Arena WebDev 综合榜",
          "modelId": "claude-sonnet-5.5-high",
          "name": "Claude Sonnet 5.5 (High)",
          "provider": "Anthropic",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1716,
            "to": 1715
          }
        },
        {
          "type": "board-updated",
          "boardId": "webdev-games",
          "boardTitle": "游戏开发",
          "field": "officialDate",
          "from": "2026-11-22",
          "to": "2026-11-23"
        },
        {
          "type": "board-updated",
          "boardId": "webdev-html",
          "boardTitle": "HTML",
          "field": "officialDate",
          "from": "2026-11-22",
          "to": "2026-11-23"
        },
        {
          "type": "board-updated",
          "boardId": "webdev-react",
          "boardTitle": "React",
          "field": "officialDate",
          "from": "2026-11-22",
          "to": "2026-11-23"
        },
        {
          "type": "board-updated",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "field": "officialDate",
          "from": "2026-11-23 23:26 JST",
          "to": "2026-11-25 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5 (high)",
          "provider": "Anthropic",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1456,
            "to": 1454
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1408,
            "to": 1407
          }
        },
        {
          "type": "model-added",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": 3,
          "score": 1390
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 3,
            "to": 4
          },
          "score": {
            "from": 1380,
            "to": 1378
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 5
          },
          "score": {
            "from": 1374,
            "to": 1372
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "qwen4-max",
          "name": "Qwen4-Max",
          "provider": "Alibaba",
          "rank": {
            "from": 5,
            "to": 6
          },
          "score": {
            "from": 1368,
            "to": 1366
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1",
          "provider": "Anthropic",
          "rank": {
            "from": 6,
            "to": 7
          },
          "score": {
            "from": 1346,
            "to": 1345
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1324,
            "to": 1324
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "inkling-2-small",
          "name": "Inkling 2 Small",
          "provider": "Thinking Machines",
          "rank": {
            "from": 8,
            "to": 9
          },
          "score": {
            "from": 1321,
            "to": 1319
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 9,
            "to": 10
          },
          "score": {
            "from": 1320,
            "to": 1318
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "qwen3.8-max",
          "name": "Qwen3.8 Max",
          "provider": "Alibaba",
          "rank": {
            "from": 10,
            "to": 11
          },
          "score": {
            "from": 1317,
            "to": 1307
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1306,
            "to": 1305
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "hy4",
          "name": "Hy4",
          "provider": "Tencent",
          "rank": {
            "from": 11,
            "to": 13
          },
          "score": {
            "from": 1309,
            "to": 1302
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 13,
            "to": 14
          },
          "score": {
            "from": 1299,
            "to": 1299
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "deepseek-v4.1-flash-1017",
          "name": "DeepSeek-V4.1-Flash (1017)",
          "provider": "DeepSeek",
          "rank": {
            "from": 14,
            "to": 15
          },
          "score": {
            "from": 1298,
            "to": 1296
          }
        },
        {
          "type": "model-removed",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": 15,
          "score": 1291
        },
        {
          "type": "board-updated",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "field": "officialDate",
          "from": "2026-11-23 23:25 JST",
          "to": "2026-11-25 03:17 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1466,
            "to": 1467
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1457,
            "to": 1460
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 3
          },
          "score": {
            "from": 1449,
            "to": 1449
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 4
          },
          "score": {
            "from": 1449,
            "to": 1448
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 5
          },
          "score": {
            "from": 1450,
            "to": 1447
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "muse-wonder",
          "name": "Muse Wonder (max)",
          "provider": "Meta",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1444,
            "to": 1445
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1434,
            "to": 1433
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1416,
            "to": 1417
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "field": "officialDate",
          "from": "2026-11-23 23:25 JST",
          "to": "2026-11-25 03:10 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1310,
            "to": 1308
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1294,
            "to": 1293
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1290,
            "to": 1288
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1",
          "provider": "Anthropic",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1285,
            "to": 1283
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1282,
            "to": 1281
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1260,
            "to": 1259
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 (xhigh)",
          "provider": "Meta",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1259,
            "to": 1258
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1254,
            "to": 1252
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-5",
          "name": "Claude Opus 5",
          "provider": "Anthropic",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1235,
            "to": 1233
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-fable-5",
          "name": "Claude Fable 5",
          "provider": "Anthropic",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1233,
            "to": 1232
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "grok-4.6",
          "name": "Grok 4.6",
          "provider": "xAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1214,
            "to": 1212
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1212,
            "to": 1211
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "muse-spark-1.2",
          "name": "Muse Spark 1.2",
          "provider": "Meta",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1207,
            "to": 1205
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-sonnet-5",
          "name": "Claude Sonnet 5",
          "provider": "Anthropic",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1201,
            "to": 1200
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-4.8",
          "name": "Claude Opus 4.8",
          "provider": "Anthropic",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1197,
            "to": 1195
          }
        },
        {
          "type": "board-updated",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "field": "coverage",
          "from": "收录全部 16 个模型，另有 1 个人类基准",
          "to": "收录全部 20 个模型，另有 1 个人类基准"
        },
        {
          "type": "board-updated",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "field": "method",
          "from": "35 名专业设计师针对真实委托网站，盲选两份交付结果。记录专家偏好 Elo。",
          "to": "40 名专业设计师针对 33 个真实委托网站完成 4,821 次盲选，按 Bradley-Terry Elo 排名。"
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gestalt-stealth",
          "name": "Gestalt (stealth)",
          "provider": "未披露",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1931,
            "to": 1932
          }
        },
        {
          "type": "model-added",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": 2,
          "score": 1755
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 3,
            "to": 4
          },
          "score": {
            "from": 1713,
            "to": 1710
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 4,
            "to": 5
          },
          "score": {
            "from": 1691,
            "to": 1684
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 6
          },
          "score": {
            "from": 1668,
            "to": 1671
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 6,
            "to": 7
          },
          "score": {
            "from": 1667,
            "to": 1664
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1663,
            "to": 1657
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 9
          },
          "score": {
            "from": 1638,
            "to": 1643
          }
        },
        {
          "type": "model-added",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": 10,
          "score": 1631
        },
        {
          "type": "model-added",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": 11,
          "score": 1430
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "qwen3.8-max",
          "name": "Qwen3.8 Max",
          "provider": "Alibaba",
          "rank": {
            "from": 9,
            "to": 12
          },
          "score": {
            "from": 1434,
            "to": 1426
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 10,
            "to": 13
          },
          "score": {
            "from": 1415,
            "to": 1407
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "glm-5.3-prime",
          "name": "GLM-5.3 Prime",
          "provider": "Z.ai",
          "rank": {
            "from": 11,
            "to": 14
          },
          "score": {
            "from": 1403,
            "to": 1400
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 12,
            "to": 15
          },
          "score": {
            "from": 1366,
            "to": 1337
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3",
          "provider": "Meta",
          "rank": {
            "from": 13,
            "to": 16
          },
          "score": {
            "from": 1335,
            "to": 1322
          }
        },
        {
          "type": "model-added",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen",
          "provider": "Google",
          "rank": 17,
          "score": 1298
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "muse-wonder",
          "name": "Muse Wonder",
          "provider": "Meta",
          "rank": {
            "from": 14,
            "to": 18
          },
          "score": {
            "from": 1249,
            "to": 1241
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "grok-4.7",
          "name": "Grok 4.7",
          "provider": "xAI",
          "rank": {
            "from": 15,
            "to": 19
          },
          "score": {
            "from": 1247,
            "to": 1236
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 16,
            "to": 20
          },
          "score": {
            "from": 1221,
            "to": 1212
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "deepseek-v4-pro",
          "name": "DeepSeek V4 Pro",
          "provider": "DeepSeek",
          "rank": {
            "from": 17,
            "to": 21
          },
          "score": {
            "from": 1121,
            "to": 1110
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "field": "officialDate",
          "from": "2026-11-23 23:23 JST",
          "to": "2026-11-25 03:16 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "arrow-2-telos",
          "name": "Arrow 2 Telos",
          "provider": "QuiverAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1540,
            "to": 1541
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1468,
            "to": 1469
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1459,
            "to": 1460
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "arrow-2",
          "name": "Arrow 2",
          "provider": "QuiverAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1417,
            "to": 1418
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1392,
            "to": 1395
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1387,
            "to": 1388
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1373,
            "to": 1372
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1371,
            "to": 1370
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-terra",
          "name": "GPT-6.1 Terra",
          "provider": "OpenAI",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1355,
            "to": 1356
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-opus-5",
          "name": "Claude Opus 5",
          "provider": "Anthropic",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1354,
            "to": 1355
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1353,
            "to": 1354
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1348,
            "to": 1350
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1345,
            "to": 1344
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "field": "officialDate",
          "from": "2026-11-23 23:22 JST",
          "to": "2026-11-25 03:15 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "claude-opus-5.5-claude-code",
          "name": "Claude Opus 5.5 (Claude Code)",
          "provider": "Claude Code",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1293,
            "to": 1292
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "gamma-5",
          "name": "Gamma 5",
          "provider": "Gamma",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1257,
            "to": 1256
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "replit",
          "name": "Replit",
          "provider": "Replit",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1239,
            "to": 1238
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "manus-1.6",
          "name": "Manus 1.6",
          "provider": "Manus",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1219,
            "to": 1220
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "alai",
          "name": "Alai",
          "provider": "Alai",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1009,
            "to": 1010
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "slidesgpt",
          "name": "SlidesGPT",
          "provider": "SlidesGPT",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1001,
            "to": 1002
          }
        },
        {
          "type": "board-updated",
          "boardId": "aa-3d",
          "boardTitle": "3D 场景",
          "field": "sourceVersion",
          "to": "v1.0"
        },
        {
          "type": "board-updated",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "field": "officialDate",
          "from": "2026-11-23",
          "to": "2026-11-24"
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon (High)",
          "provider": "Google",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1630,
            "to": 1633
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon (High)",
          "provider": "Google",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1587,
            "to": 1585
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-sol",
          "name": "gpt-6.2-sol",
          "provider": "OpenAI",
          "rank": {
            "from": 6,
            "to": 5
          },
          "score": {
            "from": 1577,
            "to": 1579
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-astra",
          "name": "gpt-6.2-astra",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 6
          },
          "score": {
            "from": 1579,
            "to": 1579
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen (High)",
          "provider": "Google",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1571,
            "to": 1570
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5 (High)",
          "provider": "Anthropic",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1568,
            "to": 1567
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1 (Max)",
          "provider": "Anthropic",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1468,
            "to": 1469
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1420,
            "to": 1419
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "glm-5.3",
          "name": "GLM 5.3",
          "provider": "Z.ai",
          "rank": {
            "from": 16,
            "to": 16
          },
          "score": {
            "from": 1348,
            "to": 1349
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "deepseek-v4-pro",
          "name": "DeepSeek V4 Pro",
          "provider": "DeepSeek",
          "rank": {
            "from": 17,
            "to": 17
          },
          "score": {
            "from": 1308,
            "to": 1307
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "field": "officialDate",
          "from": "2026-11-24 01:04 JST",
          "to": "2026-11-25 03:15 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1519,
            "to": 1516
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1492,
            "to": 1491
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1481,
            "to": 1480
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1465,
            "to": 1466
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1424,
            "to": 1429
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1419,
            "to": 1421
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen",
          "provider": "Google",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1398,
            "to": 1397
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "field": "officialDate",
          "from": "2026-11-23 23:25 JST",
          "to": "2026-11-25 03:17 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1376,
            "to": 1377
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1348,
            "to": 1349
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1339,
            "to": 1340
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1231,
            "to": 1232
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "tripo-h3.1",
          "name": "Tripo H3.1",
          "provider": "Tripo AI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1122,
            "to": 1123
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1121,
            "to": 1122
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "muse-wonder",
          "name": "Muse Wonder (max)",
          "provider": "Meta",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1119,
            "to": 1122
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "hunyuan-3d-v3.1-pro",
          "name": "Hunyuan 3D v3.1 Pro",
          "provider": "Tencent",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1117,
            "to": 1118
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1107,
            "to": 1108
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 (xhigh)",
          "provider": "Meta",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1098,
            "to": 1099
          }
        },
        {
          "type": "board-updated",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "field": "officialDate",
          "from": "2026-11-23",
          "to": "2026-10-06"
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "hi3d-v3.0",
          "name": "Hi3D v3.0",
          "provider": "Hitem3D (Math Magic)",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1387,
            "to": 1393
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "meshy-v7",
          "name": "Meshy v7",
          "provider": "Meshy",
          "rank": {
            "from": 3,
            "to": 2
          },
          "score": {
            "from": 1310,
            "to": 1311
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "meshy-v7.1",
          "name": "Meshy v7.1",
          "provider": "Meshy",
          "rank": {
            "from": 2,
            "to": 3
          },
          "score": {
            "from": 1311,
            "to": 1309
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "tripo-h3.1",
          "name": "Tripo H3.1",
          "provider": "Tripo AI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1264,
            "to": 1265
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "hunyuan3d-3.1-pro",
          "name": "Hunyuan3D 3.1 Pro",
          "provider": "Tencent",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1147,
            "to": 1156
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "seed3d-2.0",
          "name": "Seed3D 2.0",
          "provider": "ByteDance",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1106,
            "to": 1104
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "trellis.2",
          "name": "TRELLIS.2",
          "provider": "Microsoft",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1021,
            "to": 1014
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "rodin-gen-2.5-high",
          "name": "Rodin Gen-2.5 High",
          "provider": "Deemos (Hyper3D)",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 965,
            "to": 973
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "pixal3d",
          "name": "Pixal3D",
          "provider": "Tencent",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 808,
            "to": 832
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "rodin-gen-2.5-low",
          "name": "Rodin Gen-2.5 Low",
          "provider": "Deemos (Hyper3D)",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 791,
            "to": 788
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "idol-max",
          "name": "Idol Max",
          "provider": "Speridlabs",
          "rank": {
            "from": 10,
            "to": 11
          },
          "score": {
            "from": 791,
            "to": 774
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "hunyuan3d-2.1",
          "name": "Hunyuan3D 2.1",
          "provider": "Tencent",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 765,
            "to": 760
          }
        },
        {
          "type": "board-updated",
          "boardId": "rapidata-code-3d",
          "boardTitle": "文字转 Three.js",
          "field": "officialDate",
          "from": "2026-11-23",
          "to": "2026-11-24"
        },
        {
          "type": "board-updated",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "field": "sourceVersion",
          "to": "v2.1"
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2.5-sunburst",
          "name": "GPT Image 2.5 Sunburst (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1230,
            "to": 1229
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2.6-flare",
          "name": "GPT Image 2.6 Flare (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1226,
            "to": 1227
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2.5-flare",
          "name": "GPT Image 2.5 Flare (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1209,
            "to": 1210
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2",
          "name": "GPT Image 2 (high)",
          "provider": "OpenAI",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1194,
            "to": 1195
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "kling-image-4.0",
          "name": "Kling Image 4.0",
          "provider": "Kuaishou",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1181,
            "to": 1180
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "grok-imagine-image-2.0",
          "name": "Grok Imagine Image 2.0",
          "provider": "xAI",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1167,
            "to": 1166
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "mai-image-2.7-flash",
          "name": "MAI-Image-2.7-Flash",
          "provider": "Microsoft",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1159,
            "to": 1160
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "canva-craft",
          "name": "Canva Craft",
          "provider": "Canva",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1157,
            "to": 1158
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "seedream-5.5",
          "name": "Seedream 5.5",
          "provider": "ByteDance",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1135,
            "to": 1134
          }
        },
        {
          "type": "board-updated",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "field": "sourceVersion",
          "to": "v2.1"
        },
        {
          "type": "model-added",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "muse-image",
          "name": "Muse Image",
          "provider": "Meta",
          "rank": 17,
          "score": 1128
        },
        {
          "type": "model-removed",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "grok-imagine-image-2.0",
          "name": "Grok Imagine Image 2.0",
          "provider": "xAI",
          "rank": 24,
          "score": 1117
        },
        {
          "type": "board-updated",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "field": "sourceVersion",
          "to": "v2.1"
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "wan-3.0",
          "name": "Wan 3.0",
          "provider": "Alibaba",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1174,
            "to": 1175
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "utopai-x",
          "name": "Utopai X",
          "provider": "Utopai Studios",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1170,
            "to": 1173
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "seedance-2.5",
          "name": "Dreamina Seedance 2.5",
          "provider": "ByteDance",
          "rank": {
            "from": 5,
            "to": 4
          },
          "score": {
            "from": 1155,
            "to": 1155
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "hyperflow-h3",
          "name": "Hyperflow H3",
          "provider": "Video Rebirth",
          "rank": {
            "from": 4,
            "to": 5
          },
          "score": {
            "from": 1156,
            "to": 1154
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "heygen-video-1",
          "name": "HeyGen Video 1",
          "provider": "HeyGen",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1148,
            "to": 1149
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "minimax-h3-max",
          "name": "MiniMax H3 Max",
          "provider": "Fal",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1144,
            "to": 1146
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "flux-3",
          "name": "FLUX 3",
          "provider": "Black Forest Labs",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1137,
            "to": 1138
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "skyreels-v4",
          "name": "SkyReels V4",
          "provider": "Skywork AI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1133,
            "to": 1136
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "seedance-2.0",
          "name": "Dreamina Seedance 2.0",
          "provider": "ByteDance",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1133,
            "to": 1135
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "p-video-2-pro",
          "name": "P-Video-2-Pro",
          "provider": "Pruna AI",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1129,
            "to": 1128
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "gemini-omni-1.1-flash",
          "name": "Gemini Omni Flash 1.1",
          "provider": "Google",
          "rank": {
            "from": 15,
            "to": 14
          },
          "score": {
            "from": 1123,
            "to": 1124
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "pika-h3-flex",
          "name": "Pika H3 Flex",
          "provider": "Pika Art",
          "rank": {
            "from": 14,
            "to": 15
          },
          "score": {
            "from": 1124,
            "to": 1123
          }
        },
        {
          "type": "board-updated",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "field": "sourceVersion",
          "to": "v2.1"
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "seedance-2.5",
          "name": "Dreamina Seedance 2.5",
          "provider": "ByteDance",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1162,
            "to": 1161
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "utopai-x",
          "name": "Utopai X",
          "provider": "Utopai Studios",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1152,
            "to": 1151
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "boreal-h3",
          "name": "Boreal-H3",
          "provider": "Creatify",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1151,
            "to": 1148
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "minimax-h3-768p",
          "name": "MiniMax H3 (768p)",
          "provider": "MiniMax",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1136,
            "to": 1137
          }
        },
        {
          "type": "model-added",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "seedance-2.5-flash-720p",
          "name": "Dreamina Seedance 2.5 Flash (720p)",
          "provider": "ByteDance",
          "rank": 6,
          "score": 1136
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "heygen-video-1",
          "name": "HeyGen Video 1",
          "provider": "HeyGen",
          "rank": {
            "from": 6,
            "to": 7
          },
          "score": {
            "from": 1127,
            "to": 1125
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "skyreels-v4",
          "name": "SkyReels V4",
          "provider": "Skywork AI",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1125,
            "to": 1124
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "hyperflow-h3",
          "name": "Hyperflow H3",
          "provider": "Video Rebirth",
          "rank": {
            "from": 8,
            "to": 9
          },
          "score": {
            "from": 1121,
            "to": 1122
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "minimax-h3-max",
          "name": "MiniMax H3 Max",
          "provider": "Fal",
          "rank": {
            "from": 9,
            "to": 10
          },
          "score": {
            "from": 1119,
            "to": 1118
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "p-video-2-pro",
          "name": "P-Video-2-Pro",
          "provider": "Pruna AI",
          "rank": {
            "from": 10,
            "to": 11
          },
          "score": {
            "from": 1117,
            "to": 1117
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "pika-h3-flex",
          "name": "Pika H3 Flex",
          "provider": "Pika Art",
          "rank": {
            "from": 11,
            "to": 12
          },
          "score": {
            "from": 1116,
            "to": 1116
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "wan-3.0",
          "name": "Wan 3.0",
          "provider": "Alibaba",
          "rank": {
            "from": 12,
            "to": 13
          },
          "score": {
            "from": 1110,
            "to": 1112
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "agnes-video-2.5",
          "name": "Agnes-Video-2.5",
          "provider": "Sapiens AI",
          "rank": {
            "from": 13,
            "to": 15
          },
          "score": {
            "from": 1104,
            "to": 1101
          }
        },
        {
          "type": "model-removed",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "gemini-omni-1.2-flash",
          "name": "Gemini Omni Flash 1.2",
          "provider": "Google",
          "rank": 15,
          "score": 1086
        }
      ]
    },
    {
      "id": "2026-11-25T19-03Z",
      "checkedAt": "2026-11-26T03:03:42+08:00",
      "checkedBy": "Codex · 官方榜单与数据集核验",
      "summary": "更新 14 个榜单的名次、分数或官方日期，3 个 OpenArt 子榜恢复完整核验；4 个无法完整读取当前分数的 Arena 子榜沿用上期，其余 14 个榜单核验无实质变化。",
      "baseline": false,
      "previousId": "2026-11-24T19-05Z",
      "boardCount": 35,
      "rowCount": 495,
      "modelCount": 161,
      "carriedForwardBoards": [
        "webdev-games",
        "webdev-html",
        "webdev-react",
        "arena-image-webdev"
      ],
      "carriedForwardDetails": [
        {
          "id": "webdev-games",
          "title": "游戏开发",
          "url": "https://arena.ai/leaderboard/code/webdev/gaming",
          "from": "2026-11-24T19-05Z",
          "reason": "官方页面可确认当前官方日期与前 15 名顺序，并仅展示部分模型分数；本次仍无法稳定取得全部分数、置信区间和票数，保留上期完整行数据。"
        },
        {
          "id": "webdev-html",
          "title": "HTML",
          "url": "https://arena.ai/leaderboard/code/webdev/html",
          "from": "2026-11-24T19-05Z",
          "reason": "官方页面可确认当前官方日期与前 15 名顺序，并仅展示部分模型分数；本次仍无法稳定取得全部分数、置信区间和票数，保留上期完整行数据。"
        },
        {
          "id": "webdev-react",
          "title": "React",
          "url": "https://arena.ai/leaderboard/code/webdev/react",
          "from": "2026-11-24T19-05Z",
          "reason": "官方页面可确认当前官方日期与前 15 名顺序，并仅展示部分模型分数；本次仍无法稳定取得全部分数、置信区间和票数，保留上期完整行数据。"
        },
        {
          "id": "arena-image-webdev",
          "title": "截图转前端",
          "url": "https://arena.ai/leaderboard/code/image-to-webdev",
          "from": "2026-11-24T19-05Z",
          "reason": "官方页面可确认当前官方日期与前 15 名顺序，并仅展示部分模型分数；本次仍无法稳定取得全部分数、置信区间和票数，保留上期完整行数据。"
        }
      ],
      "newModels": [
        {
          "modelId": "ideogram-vector",
          "name": "Ideogram Vector",
          "provider": "Ideogram"
        },
        {
          "modelId": "magi-2",
          "name": "MAGI-2",
          "provider": "Sand.ai"
        }
      ],
      "counts": {
        "board-added": 0,
        "board-removed": 0,
        "board-updated": 10,
        "model-added": 3,
        "model-removed": 3,
        "model-moved": 138
      },
      "changes": [
        {
          "type": "board-updated",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "field": "officialDate",
          "from": "2026-11-25 03:18 JST",
          "to": "2026-11-26 03:20 JST"
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1407,
            "to": 1406
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 4,
            "to": 3
          },
          "score": {
            "from": 1378,
            "to": 1377
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 4
          },
          "score": {
            "from": 1372,
            "to": 1371
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "qwen4-max",
          "name": "Qwen4-Max",
          "provider": "Alibaba",
          "rank": {
            "from": 6,
            "to": 5
          },
          "score": {
            "from": 1366,
            "to": 1366
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1",
          "provider": "Anthropic",
          "rank": {
            "from": 7,
            "to": 6
          },
          "score": {
            "from": 1345,
            "to": 1344
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 7
          },
          "score": {
            "from": 1390,
            "to": 1330
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1324,
            "to": 1323
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "inkling-2-small",
          "name": "Inkling 2 Small",
          "provider": "Thinking Machines",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1319,
            "to": 1318
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1318,
            "to": 1316
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 12,
            "to": 11
          },
          "score": {
            "from": 1305,
            "to": 1304
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "qwen3.8-max",
          "name": "Qwen3.8 Max",
          "provider": "Alibaba",
          "rank": {
            "from": 11,
            "to": 12
          },
          "score": {
            "from": 1307,
            "to": 1304
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "hy4",
          "name": "Hy4",
          "provider": "Tencent",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1302,
            "to": 1299
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1299,
            "to": 1298
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "deepseek-v4.1-flash-1017",
          "name": "DeepSeek-V4.1-Flash (1017)",
          "provider": "DeepSeek",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1296,
            "to": 1295
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "field": "officialDate",
          "from": "2026-11-25 03:17 JST",
          "to": "2026-11-26 03:20 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1467,
            "to": 1468
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1460,
            "to": 1459
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1448,
            "to": 1449
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "muse-wonder",
          "name": "Muse Wonder (max)",
          "provider": "Meta",
          "rank": {
            "from": 6,
            "to": 5
          },
          "score": {
            "from": 1445,
            "to": 1445
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 7,
            "to": 6
          },
          "score": {
            "from": 1442,
            "to": 1442
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 5,
            "to": 7
          },
          "score": {
            "from": 1447,
            "to": 1440
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1405,
            "to": 1406
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "field": "officialDate",
          "from": "2026-11-25 03:10 JST",
          "to": "2026-11-26 03:19 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1308,
            "to": 1309
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1288,
            "to": 1290
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1",
          "provider": "Anthropic",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1283,
            "to": 1285
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1281,
            "to": 1282
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1259,
            "to": 1261
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 (xhigh)",
          "provider": "Meta",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1258,
            "to": 1259
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1252,
            "to": 1254
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-5",
          "name": "Claude Opus 5",
          "provider": "Anthropic",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1233,
            "to": 1235
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-fable-5",
          "name": "Claude Fable 5",
          "provider": "Anthropic",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1232,
            "to": 1233
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "grok-4.6",
          "name": "Grok 4.6",
          "provider": "xAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1212,
            "to": 1214
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1211,
            "to": 1212
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "muse-spark-1.2",
          "name": "Muse Spark 1.2",
          "provider": "Meta",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1205,
            "to": 1206
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-sonnet-5",
          "name": "Claude Sonnet 5",
          "provider": "Anthropic",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1200,
            "to": 1201
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-4.8",
          "name": "Claude Opus 4.8",
          "provider": "Anthropic",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1195,
            "to": 1197
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "field": "officialDate",
          "from": "2026-11-25 03:16 JST",
          "to": "2026-11-26 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "arrow-2-telos",
          "name": "Arrow 2 Telos",
          "provider": "QuiverAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1541,
            "to": 1540
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1460,
            "to": 1463
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "arrow-2",
          "name": "Arrow 2",
          "provider": "QuiverAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1418,
            "to": 1417
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1395,
            "to": 1399
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1388,
            "to": 1387
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1370,
            "to": 1369
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 Max",
          "provider": "Meta",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1361,
            "to": 1359
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-terra",
          "name": "GPT-6.1 Terra",
          "provider": "OpenAI",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1356,
            "to": 1359
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1354,
            "to": 1355
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 14,
            "to": 13
          },
          "score": {
            "from": 1350,
            "to": 1351
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6-sol",
          "name": "GPT-6 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 13,
            "to": 14
          },
          "score": {
            "from": 1352,
            "to": 1350
          }
        },
        {
          "type": "model-added",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "ideogram-vector",
          "name": "Ideogram Vector",
          "provider": "Ideogram",
          "rank": 15,
          "score": 1349
        },
        {
          "type": "model-removed",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": 15,
          "score": 1344
        },
        {
          "type": "board-updated",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "field": "officialDate",
          "from": "2026-11-25 03:15 JST",
          "to": "2026-11-26 03:17 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "playyy",
          "name": "Playyy",
          "provider": "Playyy",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1300,
            "to": 1301
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "gamma-5",
          "name": "Gamma 5",
          "provider": "Gamma",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1256,
            "to": 1257
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "replit",
          "name": "Replit",
          "provider": "Replit",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1238,
            "to": 1239
          }
        },
        {
          "type": "board-updated",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "field": "officialDate",
          "from": "2026-11-24",
          "to": "2026-11-25"
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1633,
            "to": 1638
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1625,
            "to": 1624
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1587,
            "to": 1585
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 6,
            "to": 5
          },
          "score": {
            "from": 1579,
            "to": 1579
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 6
          },
          "score": {
            "from": 1579,
            "to": 1575
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1450,
            "to": 1451
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1419,
            "to": 1418
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "grok-4.7",
          "name": "Grok 4.7",
          "provider": "xAI",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1396,
            "to": 1397
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "deepseek-v4-pro",
          "name": "DeepSeek V4 Pro",
          "provider": "DeepSeek",
          "rank": {
            "from": 17,
            "to": 17
          },
          "score": {
            "from": 1307,
            "to": 1308
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "field": "officialDate",
          "from": "2026-11-25 03:15 JST",
          "to": "2026-11-26 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1516,
            "to": 1517
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1511,
            "to": 1510
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1491,
            "to": 1489
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 5,
            "to": 4
          },
          "score": {
            "from": 1466,
            "to": 1469
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 5
          },
          "score": {
            "from": 1480,
            "to": 1467
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1429,
            "to": 1432
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1421,
            "to": 1422
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1413,
            "to": 1415
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen",
          "provider": "Google",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1397,
            "to": 1399
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1394,
            "to": 1395
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "field": "officialDate",
          "from": "2026-11-25 03:17 JST",
          "to": "2026-11-26 03:19 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1349,
            "to": 1348
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1232,
            "to": 1231
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1122,
            "to": 1121
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "muse-wonder",
          "name": "Muse Wonder (max)",
          "provider": "Meta",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1122,
            "to": 1121
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "hunyuan-3d-v3.1-pro",
          "name": "Hunyuan 3D v3.1 Pro",
          "provider": "Tencent",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1118,
            "to": 1117
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1108,
            "to": 1107
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 (xhigh)",
          "provider": "Meta",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1099,
            "to": 1098
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "rodin-gen-2.5",
          "name": "Rodin Gen-2.5",
          "provider": "Hyper3D",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1097,
            "to": 1096
          }
        },
        {
          "type": "board-updated",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "field": "officialDate",
          "from": "2026-10-06",
          "to": "2026-11-25"
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "hi3d-v3.0",
          "name": "Hi3D v3.0",
          "provider": "Hitem3D (Math Magic)",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1393,
            "to": 1397
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "meshy-v7.1",
          "name": "Meshy v7.1",
          "provider": "Meshy",
          "rank": {
            "from": 3,
            "to": 2
          },
          "score": {
            "from": 1309,
            "to": 1314
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "meshy-v7",
          "name": "Meshy v7",
          "provider": "Meshy",
          "rank": {
            "from": 2,
            "to": 3
          },
          "score": {
            "from": 1311,
            "to": 1311
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "tripo-h3.1",
          "name": "Tripo H3.1",
          "provider": "VAST (Tripo)",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1265,
            "to": 1264
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "hunyuan3d-3.1-pro",
          "name": "Hunyuan3D 3.1 Pro",
          "provider": "Tencent",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1156,
            "to": 1154
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "seed3d-2.0",
          "name": "Seed3D 2.0",
          "provider": "ByteDance",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1104,
            "to": 1103
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "trellis.2",
          "name": "TRELLIS.2 Open Weights",
          "provider": "Microsoft",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1014,
            "to": 1013
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "rodin-gen-2.5-high",
          "name": "Rodin Gen-2.5 High",
          "provider": "Deemos (Hyper3D)",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 973,
            "to": 972
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "pixal3d",
          "name": "Pixal3D Open Weights",
          "provider": "Tencent (ARC Lab)",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 832,
            "to": 837
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "rodin-gen-2.5-low",
          "name": "Rodin Gen-2.5 Low",
          "provider": "Deemos (Hyper3D)",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 788,
            "to": 787
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "idol-max",
          "name": "Idol Max",
          "provider": "Speridlabs",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 774,
            "to": 773
          }
        },
        {
          "type": "model-moved",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "modelId": "hunyuan3d-2.1",
          "name": "Hunyuan3D 2.1 Open Weights",
          "provider": "Tencent",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 760,
            "to": 759
          }
        },
        {
          "type": "board-updated",
          "boardId": "rapidata-code-3d",
          "boardTitle": "文字转 Three.js",
          "field": "officialDate",
          "from": "2026-11-24",
          "to": "2026-11-25"
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2.6-sunburst",
          "name": "GPT Image 2.6 Sunburst (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1263,
            "to": 1264
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2.5-sunburst",
          "name": "GPT Image 2.5 Sunburst (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1229,
            "to": 1230
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2.6-flare",
          "name": "GPT Image 2.6 Flare (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1227,
            "to": 1226
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "mai-image-2.7",
          "name": "MAI-Image-2.7",
          "provider": "Microsoft",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1215,
            "to": 1216
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2.5-flare",
          "name": "GPT Image 2.5 Flare (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1210,
            "to": 1212
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2",
          "name": "GPT Image 2 (high)",
          "provider": "OpenAI",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1195,
            "to": 1196
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "kling-image-4.0",
          "name": "Kling Image 4.0",
          "provider": "Kuaishou",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1180,
            "to": 1181
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "grok-imagine-image-2.0",
          "name": "Grok Imagine Image 2.0",
          "provider": "xAI",
          "rank": {
            "from": 10,
            "to": 9
          },
          "score": {
            "from": 1166,
            "to": 1168
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "mai-image-2.6",
          "name": "MAI-Image-2.6",
          "provider": "Microsoft",
          "rank": {
            "from": 9,
            "to": 10
          },
          "score": {
            "from": 1168,
            "to": 1167
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "nano-banana-2",
          "name": "Nano Banana 2 (Gemini 3.1 Flash Image)",
          "provider": "Google",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1144,
            "to": 1145
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "muse-image",
          "name": "Muse Image",
          "provider": "Meta",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1126,
            "to": 1127
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "mai-image-2.7",
          "name": "MAI-Image-2.7",
          "provider": "Microsoft",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1215,
            "to": 1217
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "gpt-image-2.6-sunburst",
          "name": "GPT Image 2.6 Sunburst (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1211,
            "to": 1212
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "gpt-image-2.6-flare",
          "name": "GPT Image 2.6 Flare (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1205,
            "to": 1204
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "gpt-image-2.5-flare",
          "name": "GPT Image 2.5 Flare (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1185,
            "to": 1187
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "kling-image-4.0",
          "name": "Kling Image 4.0",
          "provider": "Kuaishou",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1183,
            "to": 1184
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "krea-3-ultra",
          "name": "Krea 3 (Ultra)",
          "provider": "Krea",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1153,
            "to": 1155
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "mai-image-2.6",
          "name": "MAI-Image-2.6",
          "provider": "Microsoft",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1151,
            "to": 1152
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "mai-image-2.6-flash",
          "name": "MAI-Image-2.6-Flash",
          "provider": "Microsoft",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1145,
            "to": 1147
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "gpt-image-2",
          "name": "GPT Image 2 (high)",
          "provider": "OpenAI",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1139,
            "to": 1140
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "h3-image",
          "name": "H3-Image",
          "provider": "MiniMax",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1136,
            "to": 1135
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "seedream-5.0-pro",
          "name": "Seedream 5.0 Pro",
          "provider": "ByteDance",
          "rank": {
            "from": 16,
            "to": 15
          },
          "score": {
            "from": 1132,
            "to": 1132
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "h3-image-highspeed",
          "name": "H3-Image Highspeed",
          "provider": "MiniMax",
          "rank": {
            "from": 15,
            "to": 16
          },
          "score": {
            "from": 1133,
            "to": 1132
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "muse-image",
          "name": "Muse Image",
          "provider": "Meta",
          "rank": {
            "from": 17,
            "to": 17
          },
          "score": {
            "from": 1128,
            "to": 1130
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "minimax-h3-768p",
          "name": "MiniMax H3 (768p)",
          "provider": "MiniMax",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1163,
            "to": 1164
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "hyperflow-h3",
          "name": "Hyperflow H3",
          "provider": "Video Rebirth",
          "rank": {
            "from": 5,
            "to": 4
          },
          "score": {
            "from": 1154,
            "to": 1156
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "seedance-2.5",
          "name": "Dreamina Seedance 2.5",
          "provider": "ByteDance",
          "rank": {
            "from": 4,
            "to": 5
          },
          "score": {
            "from": 1155,
            "to": 1154
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "gemini-omni-1.2-flash",
          "name": "Gemini Omni Flash 1.2",
          "provider": "Google",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1153,
            "to": 1152
          }
        },
        {
          "type": "model-added",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "magi-2",
          "name": "MAGI-2",
          "provider": "Sand.ai",
          "rank": 7,
          "score": 1150
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "flux-3-max",
          "name": "FLUX 3 Max",
          "provider": "Fal",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1150,
            "to": 1150
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "heygen-video-1",
          "name": "HeyGen Video 1",
          "provider": "HeyGen",
          "rank": {
            "from": 8,
            "to": 9
          },
          "score": {
            "from": 1149,
            "to": 1150
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "minimax-h3-max",
          "name": "MiniMax H3 Max",
          "provider": "Fal",
          "rank": {
            "from": 9,
            "to": 10
          },
          "score": {
            "from": 1146,
            "to": 1145
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "flux-3",
          "name": "FLUX 3",
          "provider": "Black Forest Labs",
          "rank": {
            "from": 10,
            "to": 11
          },
          "score": {
            "from": 1138,
            "to": 1138
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "skyreels-v4",
          "name": "SkyReels V4",
          "provider": "Skywork AI",
          "rank": {
            "from": 11,
            "to": 12
          },
          "score": {
            "from": 1136,
            "to": 1136
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "seedance-2.0",
          "name": "Dreamina Seedance 2.0",
          "provider": "ByteDance",
          "rank": {
            "from": 12,
            "to": 13
          },
          "score": {
            "from": 1135,
            "to": 1135
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "p-video-2-pro",
          "name": "P-Video-2-Pro",
          "provider": "Pruna AI",
          "rank": {
            "from": 13,
            "to": 14
          },
          "score": {
            "from": 1128,
            "to": 1129
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "gemini-omni-1.1-flash",
          "name": "Gemini Omni Flash 1.1",
          "provider": "Google",
          "rank": {
            "from": 14,
            "to": 15
          },
          "score": {
            "from": 1124,
            "to": 1124
          }
        },
        {
          "type": "model-removed",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "pika-h3-flex",
          "name": "Pika H3 Flex",
          "provider": "Pika Art",
          "rank": 15,
          "score": 1123
        },
        {
          "type": "model-added",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "magi-2",
          "name": "MAGI-2",
          "provider": "Sand.ai",
          "rank": 1,
          "score": 1163
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "seedance-2.5",
          "name": "Dreamina Seedance 2.5",
          "provider": "ByteDance",
          "rank": {
            "from": 1,
            "to": 2
          },
          "score": {
            "from": 1161,
            "to": 1158
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "utopai-x",
          "name": "Utopai X",
          "provider": "Utopai Studios",
          "rank": {
            "from": 2,
            "to": 3
          },
          "score": {
            "from": 1151,
            "to": 1148
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "boreal-h3",
          "name": "Boreal-H3",
          "provider": "Creatify",
          "rank": {
            "from": 3,
            "to": 4
          },
          "score": {
            "from": 1148,
            "to": 1145
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "seedance-2.0",
          "name": "Dreamina Seedance 2.0",
          "provider": "ByteDance",
          "rank": {
            "from": 4,
            "to": 5
          },
          "score": {
            "from": 1141,
            "to": 1140
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "minimax-h3-768p",
          "name": "MiniMax H3 (768p)",
          "provider": "MiniMax",
          "rank": {
            "from": 5,
            "to": 6
          },
          "score": {
            "from": 1137,
            "to": 1135
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "seedance-2.5-flash-720p",
          "name": "Dreamina Seedance 2.5 Flash (720p)",
          "provider": "ByteDance",
          "rank": {
            "from": 6,
            "to": 7
          },
          "score": {
            "from": 1136,
            "to": 1135
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "skyreels-v4",
          "name": "SkyReels V4",
          "provider": "Skywork AI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1124,
            "to": 1123
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "heygen-video-1",
          "name": "HeyGen Video 1",
          "provider": "HeyGen",
          "rank": {
            "from": 7,
            "to": 9
          },
          "score": {
            "from": 1125,
            "to": 1123
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "hyperflow-h3",
          "name": "Hyperflow H3",
          "provider": "Video Rebirth",
          "rank": {
            "from": 9,
            "to": 10
          },
          "score": {
            "from": 1122,
            "to": 1120
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "p-video-2-pro",
          "name": "P-Video-2-Pro",
          "provider": "Pruna AI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1117,
            "to": 1118
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "minimax-h3-max",
          "name": "MiniMax H3 Max",
          "provider": "Fal",
          "rank": {
            "from": 10,
            "to": 12
          },
          "score": {
            "from": 1118,
            "to": 1117
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "pika-h3-flex",
          "name": "Pika H3 Flex",
          "provider": "Pika Art",
          "rank": {
            "from": 12,
            "to": 13
          },
          "score": {
            "from": 1116,
            "to": 1116
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "wan-3.0",
          "name": "Wan 3.0",
          "provider": "Alibaba",
          "rank": {
            "from": 13,
            "to": 14
          },
          "score": {
            "from": 1112,
            "to": 1110
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "hidream-o1-video-1.0",
          "name": "HiDream-O1-Video-1.0",
          "provider": "HiDream",
          "rank": {
            "from": 14,
            "to": 15
          },
          "score": {
            "from": 1103,
            "to": 1100
          }
        },
        {
          "type": "model-removed",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "agnes-video-2.5",
          "name": "Agnes-Video-2.5",
          "provider": "Sapiens AI",
          "rank": 15,
          "score": 1101
        }
      ]
    },
    {
      "id": "2026-11-26T19-04Z",
      "checkedAt": "2026-11-27T03:04:42+08:00",
      "checkedBy": "Codex · 官方榜单与数据集核验",
      "summary": "更新 11 个榜单的名次、分数或官方日期：Contra 新增 3 个模型档位并整体重排，DesignArena 与 Spline 刷新；4 个无法完整读取当前分数的 Arena 子榜沿用上期，其余 20 个榜单核验无实质变化。",
      "baseline": false,
      "previousId": "2026-11-25T19-03Z",
      "boardCount": 35,
      "rowCount": 498,
      "modelCount": 163,
      "carriedForwardBoards": [
        "webdev-games",
        "webdev-html",
        "webdev-react",
        "arena-image-webdev"
      ],
      "carriedForwardDetails": [
        {
          "id": "webdev-games",
          "title": "游戏开发",
          "url": "https://arena.ai/leaderboard/code/webdev/gaming",
          "from": "2026-11-25T19-03Z",
          "reason": "官方页面可确认当前官方日期与前 15 名顺序，并仅展示部分模型分数；本次仍无法稳定取得全部分数、置信区间和票数，保留上期完整行数据。"
        },
        {
          "id": "webdev-html",
          "title": "HTML",
          "url": "https://arena.ai/leaderboard/code/webdev/html",
          "from": "2026-11-25T19-03Z",
          "reason": "官方页面可确认当前官方日期与前 15 名顺序，并仅展示部分模型分数；本次仍无法稳定取得全部分数、置信区间和票数，保留上期完整行数据。"
        },
        {
          "id": "webdev-react",
          "title": "React",
          "url": "https://arena.ai/leaderboard/code/webdev/react",
          "from": "2026-11-25T19-03Z",
          "reason": "官方页面可确认当前官方日期与前 15 名顺序，并仅展示部分模型分数；本次仍无法稳定取得全部分数、置信区间和票数，保留上期完整行数据。"
        },
        {
          "id": "arena-image-webdev",
          "title": "截图转前端",
          "url": "https://arena.ai/leaderboard/code/image-to-webdev",
          "from": "2026-11-25T19-03Z",
          "reason": "官方页面可确认当前官方日期与前 15 名顺序，并仅展示部分模型分数；本次仍无法稳定取得全部分数、置信区间和票数，保留上期完整行数据。"
        }
      ],
      "newModels": [
        {
          "modelId": "minimax-m3.1-flash",
          "name": "MiniMax M3.1 Flash",
          "provider": "MiniMax"
        },
        {
          "modelId": "hy4-flash",
          "name": "Tencent Hy4 Flash",
          "provider": "Tencent"
        }
      ],
      "counts": {
        "board-added": 0,
        "board-removed": 0,
        "board-updated": 11,
        "model-added": 3,
        "model-removed": 0,
        "model-moved": 84
      },
      "changes": [
        {
          "type": "board-updated",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "field": "officialDate",
          "from": "2026-11-26 03:20 JST",
          "to": "2026-11-27 03:19 JST"
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1371,
            "to": 1372
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1",
          "provider": "Anthropic",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1344,
            "to": 1345
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1330,
            "to": 1327
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "inkling-2-small",
          "name": "Inkling 2 Small",
          "provider": "Thinking Machines",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1318,
            "to": 1319
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1316,
            "to": 1317
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 14,
            "to": 13
          },
          "score": {
            "from": 1298,
            "to": 1299
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "deepseek-v4.1-flash-1017",
          "name": "DeepSeek-V4.1-Flash (1017)",
          "provider": "DeepSeek",
          "rank": {
            "from": 15,
            "to": 14
          },
          "score": {
            "from": 1295,
            "to": 1296
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "hy4",
          "name": "Hy4",
          "provider": "Tencent",
          "rank": {
            "from": 13,
            "to": 15
          },
          "score": {
            "from": 1299,
            "to": 1293
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "field": "officialDate",
          "from": "2026-11-26 03:20 JST",
          "to": "2026-11-27 03:19 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1468,
            "to": 1465
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1449,
            "to": 1448
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1442,
            "to": 1443
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "inkling-2-small",
          "name": "Inkling 2 Small",
          "provider": "Thinking Machines",
          "rank": {
            "from": 8,
            "to": 7
          },
          "score": {
            "from": 1437,
            "to": 1437
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1440,
            "to": 1436
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1417,
            "to": 1416
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1413,
            "to": 1412
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "field": "officialDate",
          "from": "2026-11-26 03:19 JST",
          "to": "2026-11-27 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1309,
            "to": 1310
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1293,
            "to": 1294
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1282,
            "to": 1284
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 (xhigh)",
          "provider": "Meta",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1259,
            "to": 1260
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-fable-5",
          "name": "Claude Fable 5",
          "provider": "Anthropic",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1233,
            "to": 1234
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1212,
            "to": 1213
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "muse-spark-1.2",
          "name": "Muse Spark 1.2",
          "provider": "Meta",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1206,
            "to": 1207
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-sonnet-5",
          "name": "Claude Sonnet 5",
          "provider": "Anthropic",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1201,
            "to": 1202
          }
        },
        {
          "type": "board-updated",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "field": "coverage",
          "from": "收录全部 20 个模型，另有 1 个人类基准",
          "to": "收录全部 23 个模型，另有 1 个人类基准"
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gestalt-stealth",
          "name": "Gestalt (stealth)",
          "provider": "未披露",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1932,
            "to": 1941
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1755,
            "to": 1757
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1710,
            "to": 1718
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1684,
            "to": 1693
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1671,
            "to": 1687
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 8,
            "to": 7
          },
          "score": {
            "from": 1657,
            "to": 1667
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1664,
            "to": 1666
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1643,
            "to": 1651
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1631,
            "to": 1596
          }
        },
        {
          "type": "model-added",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "hy4",
          "name": "Tencent Hy4",
          "provider": "Tencent",
          "rank": 11,
          "score": 1497
        },
        {
          "type": "model-added",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "minimax-m3.1-flash",
          "name": "MiniMax M3.1 Flash",
          "provider": "MiniMax",
          "rank": 12,
          "score": 1465
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 11,
            "to": 13
          },
          "score": {
            "from": 1430,
            "to": 1447
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "qwen3.8-max",
          "name": "Qwen3.8 Max",
          "provider": "Alibaba",
          "rank": {
            "from": 12,
            "to": 14
          },
          "score": {
            "from": 1426,
            "to": 1435
          }
        },
        {
          "type": "model-added",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "hy4-flash",
          "name": "Tencent Hy4 Flash",
          "provider": "Tencent",
          "rank": 15,
          "score": 1426
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 13,
            "to": 16
          },
          "score": {
            "from": 1407,
            "to": 1414
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "glm-5.3-prime",
          "name": "GLM-5.3 Prime",
          "provider": "Z.ai",
          "rank": {
            "from": 14,
            "to": 17
          },
          "score": {
            "from": 1400,
            "to": 1404
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 15,
            "to": 18
          },
          "score": {
            "from": 1337,
            "to": 1343
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3",
          "provider": "Meta",
          "rank": {
            "from": 16,
            "to": 19
          },
          "score": {
            "from": 1322,
            "to": 1326
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen",
          "provider": "Google",
          "rank": {
            "from": 17,
            "to": 20
          },
          "score": {
            "from": 1298,
            "to": 1303
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "muse-wonder",
          "name": "Muse Wonder",
          "provider": "Meta",
          "rank": {
            "from": 18,
            "to": 21
          },
          "score": {
            "from": 1241,
            "to": 1249
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "grok-4.7",
          "name": "Grok 4.7",
          "provider": "xAI",
          "rank": {
            "from": 19,
            "to": 22
          },
          "score": {
            "from": 1236,
            "to": 1242
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 20,
            "to": 23
          },
          "score": {
            "from": 1212,
            "to": 1217
          }
        },
        {
          "type": "model-moved",
          "boardId": "contra-fdb",
          "boardTitle": "真实网站设计",
          "modelId": "deepseek-v4-pro",
          "name": "DeepSeek V4 Pro",
          "provider": "DeepSeek",
          "rank": {
            "from": 21,
            "to": 24
          },
          "score": {
            "from": 1110,
            "to": 1107
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "field": "officialDate",
          "from": "2026-11-26 03:18 JST",
          "to": "2026-11-27 03:17 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1469,
            "to": 1468
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "arrow-2",
          "name": "Arrow 2",
          "provider": "QuiverAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1417,
            "to": 1416
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1399,
            "to": 1402
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1387,
            "to": 1386
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 8,
            "to": 7
          },
          "score": {
            "from": 1369,
            "to": 1370
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1372,
            "to": 1370
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-terra",
          "name": "GPT-6.1 Terra",
          "provider": "OpenAI",
          "rank": {
            "from": 10,
            "to": 9
          },
          "score": {
            "from": 1359,
            "to": 1360
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 Max",
          "provider": "Meta",
          "rank": {
            "from": 9,
            "to": 10
          },
          "score": {
            "from": 1359,
            "to": 1358
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 12,
            "to": 11
          },
          "score": {
            "from": 1355,
            "to": 1355
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-opus-5",
          "name": "Claude Opus 5",
          "provider": "Anthropic",
          "rank": {
            "from": 11,
            "to": 12
          },
          "score": {
            "from": 1355,
            "to": 1353
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1351,
            "to": 1350
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "ideogram-vector",
          "name": "Ideogram Vector",
          "provider": "Ideogram",
          "rank": {
            "from": 15,
            "to": 14
          },
          "score": {
            "from": 1349,
            "to": 1350
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6-sol",
          "name": "GPT-6 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 14,
            "to": 15
          },
          "score": {
            "from": 1350,
            "to": 1349
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "field": "officialDate",
          "from": "2026-11-26 03:17 JST",
          "to": "2026-11-27 03:16 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "playyy",
          "name": "Playyy",
          "provider": "Playyy",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1301,
            "to": 1300
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "claude-opus-5.5-claude-code",
          "name": "Claude Opus 5.5 (Claude Code)",
          "provider": "Claude Code",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1292,
            "to": 1293
          }
        },
        {
          "type": "board-updated",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "field": "officialDate",
          "from": "2026-11-25",
          "to": "2026-11-26"
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1638,
            "to": 1641
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1624,
            "to": 1627
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 4,
            "to": 3
          },
          "score": {
            "from": 1585,
            "to": 1584
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 4
          },
          "score": {
            "from": 1585,
            "to": 1583
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1579,
            "to": 1578
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1575,
            "to": 1576
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen",
          "provider": "Google",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1570,
            "to": 1568
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1567,
            "to": 1566
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1493,
            "to": 1492
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1467,
            "to": 1466
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "glm-5.3",
          "name": "GLM 5.3",
          "provider": "Z.ai",
          "rank": {
            "from": 16,
            "to": 16
          },
          "score": {
            "from": 1349,
            "to": 1348
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "field": "officialDate",
          "from": "2026-11-26 03:18 JST",
          "to": "2026-11-27 03:16 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1517,
            "to": 1518
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1510,
            "to": 1512
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1489,
            "to": 1487
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 4
          },
          "score": {
            "from": 1467,
            "to": 1472
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 4,
            "to": 5
          },
          "score": {
            "from": 1469,
            "to": 1470
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1448,
            "to": 1449
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1432,
            "to": 1429
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1422,
            "to": 1421
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1415,
            "to": 1416
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1395,
            "to": 1396
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "field": "officialDate",
          "from": "2026-11-26 03:19 JST",
          "to": "2026-11-27 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1377,
            "to": 1376
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "tripo-h3.1",
          "name": "Tripo H3.1",
          "provider": "Tripo AI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1123,
            "to": 1122
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "hunyuan-3d-v3.1-pro",
          "name": "Hunyuan 3D v3.1 Pro",
          "provider": "Tencent",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1117,
            "to": 1116
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "grok-4.6",
          "name": "Grok 4.6",
          "provider": "xAI",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1114,
            "to": 1113
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1107,
            "to": 1103
          }
        },
        {
          "type": "board-updated",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "field": "officialDate",
          "from": "2026-11-25",
          "to": "2026-11-26"
        },
        {
          "type": "board-updated",
          "boardId": "rapidata-code-3d",
          "boardTitle": "文字转 Three.js",
          "field": "officialDate",
          "from": "2026-11-25",
          "to": "2026-11-26"
        }
      ]
    },
    {
      "id": "2026-11-27T19-01Z",
      "checkedAt": "2026-11-28T03:01:22+08:00",
      "checkedBy": "OpenAI Codex",
      "summary": "完整核验 35 个榜单；更新 10 个榜单的名次或分数及 1 个榜单的官方日期，5 个榜单因官方页面未完整暴露当前全量字段而沿用上期完整数据。",
      "baseline": false,
      "previousId": "2026-11-26T19-04Z",
      "boardCount": 35,
      "rowCount": 498,
      "modelCount": 160,
      "carriedForwardBoards": [
        "webdev-games",
        "webdev-html",
        "webdev-react",
        "arena-image-webdev",
        "lmarena-text"
      ],
      "carriedForwardDetails": [
        {
          "id": "webdev-games",
          "title": "游戏开发",
          "url": "https://arena.ai/leaderboard/code/webdev/gaming",
          "from": "2026-11-26T19-04Z",
          "reason": "官方页面可确认当前官方日期、前 15 名顺序和部分模型分数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-html",
          "title": "HTML",
          "url": "https://arena.ai/leaderboard/code/webdev/html",
          "from": "2026-11-26T19-04Z",
          "reason": "官方页面可确认当前官方日期、前 15 名顺序和部分模型分数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-react",
          "title": "React",
          "url": "https://arena.ai/leaderboard/code/webdev/react",
          "from": "2026-11-26T19-04Z",
          "reason": "官方页面可确认当前官方日期、前 15 名顺序和部分模型分数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-image-webdev",
          "title": "截图转前端",
          "url": "https://arena.ai/leaderboard/code/image-to-webdev",
          "from": "2026-11-26T19-04Z",
          "reason": "官方页面可确认当前官方日期、前 15 名顺序和部分模型分数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "lmarena-text",
          "title": "综合文本",
          "url": "https://arena.ai/leaderboard/chat/text",
          "from": "2026-11-26T19-04Z",
          "reason": "官方页面可确认 2026-11-22 的当前前 15 名顺序与部分模型分数，且顺序已较上期变化，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        }
      ],
      "newModels": [
        {
          "modelId": "deepseek-v4.1-flash",
          "name": "DeepSeek-V4.1-Flash (1017)",
          "provider": "DeepSeek"
        },
        {
          "modelId": "claude-sonnet-4.6",
          "name": "Claude Sonnet 4.6 PPTX",
          "provider": "Anthropic"
        },
        {
          "modelId": "kling-4.0",
          "name": "Kling 4.0",
          "provider": "KlingAI"
        }
      ],
      "counts": {
        "board-added": 0,
        "board-removed": 0,
        "board-updated": 9,
        "model-added": 9,
        "model-removed": 9,
        "model-moved": 60
      },
      "changes": [
        {
          "type": "board-updated",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "field": "officialDate",
          "from": "2026-11-27 03:19 JST",
          "to": "2026-11-28 03:19 JST"
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 7
          },
          "score": {
            "from": 1323,
            "to": 1323
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1327,
            "to": 1322
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1304,
            "to": 1305
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1299,
            "to": 1300
          }
        },
        {
          "type": "model-added",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "deepseek-v4.1-flash",
          "name": "DeepSeek-V4.1-Flash (1017)",
          "provider": "DeepSeek",
          "rank": 14,
          "score": 1296
        },
        {
          "type": "model-removed",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "deepseek-v4.1-flash-1017",
          "name": "DeepSeek-V4.1-Flash (1017)",
          "provider": "DeepSeek",
          "rank": 14,
          "score": 1296
        },
        {
          "type": "board-updated",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "field": "officialDate",
          "from": "2026-11-27 03:19 JST",
          "to": "2026-11-28 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1465,
            "to": 1464
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1459,
            "to": 1458
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1448,
            "to": 1447
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1436,
            "to": 1434
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1416,
            "to": 1417
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1412,
            "to": 1413
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "field": "officialDate",
          "from": "2026-11-27 03:18 JST",
          "to": "2026-11-28 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1310,
            "to": 1311
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1294,
            "to": 1293
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1290,
            "to": 1291
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 5,
            "to": 4
          },
          "score": {
            "from": 1284,
            "to": 1285
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1",
          "provider": "Anthropic",
          "rank": {
            "from": 4,
            "to": 5
          },
          "score": {
            "from": 1285,
            "to": 1285
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "field": "officialDate",
          "from": "2026-11-27 03:17 JST",
          "to": "2026-11-28 03:17 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1463,
            "to": 1461
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "arrow-2",
          "name": "Arrow 2",
          "provider": "QuiverAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1416,
            "to": 1417
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1402,
            "to": 1399
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1386,
            "to": 1384
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 8,
            "to": 7
          },
          "score": {
            "from": 1370,
            "to": 1370
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1370,
            "to": 1369
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-terra",
          "name": "GPT-6.1 Terra",
          "provider": "OpenAI",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1360,
            "to": 1361
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 Max",
          "provider": "Meta",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1358,
            "to": 1359
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1355,
            "to": 1356
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-opus-5",
          "name": "Claude Opus 5",
          "provider": "Anthropic",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1353,
            "to": 1354
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "field": "officialDate",
          "from": "2026-11-27 03:16 JST",
          "to": "2026-11-28 03:16 JST"
        },
        {
          "type": "model-added",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5 Claude Code",
          "provider": "Anthropic",
          "rank": 2,
          "score": 1293
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "manus-1.6",
          "name": "Manus 1.6",
          "provider": "Manus",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1220,
            "to": 1219
          }
        },
        {
          "type": "model-added",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "claude-opus-4.6",
          "name": "Claude Opus 4.6 PPTX",
          "provider": "Anthropic",
          "rank": 7,
          "score": 1195
        },
        {
          "type": "model-added",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "claude-sonnet-4.6",
          "name": "Claude Sonnet 4.6 PPTX",
          "provider": "Anthropic",
          "rank": 8,
          "score": 1180
        },
        {
          "type": "model-removed",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "claude-opus-5.5-claude-code",
          "name": "Claude Opus 5.5 (Claude Code)",
          "provider": "Claude Code",
          "rank": 2,
          "score": 1293
        },
        {
          "type": "model-removed",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "claude-opus-4.6-pptx",
          "name": "Claude Opus 4.6 (PPTX)",
          "provider": "Claude (PPTX)",
          "rank": 7,
          "score": 1195
        },
        {
          "type": "model-removed",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "claude-sonnet-4.6-pptx",
          "name": "Claude Sonnet 4.6 (PPTX)",
          "provider": "Claude (PPTX)",
          "rank": 8,
          "score": 1180
        },
        {
          "type": "board-updated",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "field": "officialDate",
          "from": "2026-11-26",
          "to": "2026-11-27"
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1578,
            "to": 1576
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1576,
            "to": 1575
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen",
          "provider": "Google",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1568,
            "to": 1569
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1451,
            "to": 1452
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-3.8-flash",
          "name": "Gemini 3.8 Flash",
          "provider": "Google",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1412,
            "to": 1413
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "grok-4.7",
          "name": "Grok 4.7",
          "provider": "xAI",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1397,
            "to": 1398
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "deepseek-v4-pro",
          "name": "DeepSeek V4 Pro",
          "provider": "DeepSeek",
          "rank": {
            "from": 17,
            "to": 17
          },
          "score": {
            "from": 1308,
            "to": 1310
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "field": "officialDate",
          "from": "2026-11-27 03:16 JST",
          "to": "2026-11-28 03:16 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1518,
            "to": 1517
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "claude-fable-5.2",
          "name": "Claude Fable 5.2",
          "provider": "Anthropic",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1512,
            "to": 1511
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1487,
            "to": 1486
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 5,
            "to": 4
          },
          "score": {
            "from": 1470,
            "to": 1471
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 5
          },
          "score": {
            "from": 1472,
            "to": 1466
          }
        },
        {
          "type": "model-added",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "qwen4-max",
          "name": "Qwen4-Max",
          "provider": "Alibaba",
          "rank": 8,
          "score": 1430
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 9
          },
          "score": {
            "from": 1429,
            "to": 1426
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 9,
            "to": 10
          },
          "score": {
            "from": 1421,
            "to": 1422
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1416,
            "to": 1418
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "muse-wonder",
          "name": "Muse Wonder (max)",
          "provider": "Meta",
          "rank": {
            "from": 10,
            "to": 12
          },
          "score": {
            "from": 1418,
            "to": 1418
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen",
          "provider": "Google",
          "rank": {
            "from": 12,
            "to": 13
          },
          "score": {
            "from": 1399,
            "to": 1400
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 13,
            "to": 14
          },
          "score": {
            "from": 1396,
            "to": 1395
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1",
          "provider": "Anthropic",
          "rank": {
            "from": 14,
            "to": 15
          },
          "score": {
            "from": 1374,
            "to": 1374
          }
        },
        {
          "type": "model-removed",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 Max",
          "provider": "Meta",
          "rank": 15,
          "score": 1364
        },
        {
          "type": "board-updated",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "field": "officialDate",
          "from": "2026-11-27 03:18 JST",
          "to": "2026-11-28 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1376,
            "to": 1377
          }
        },
        {
          "type": "model-added",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "meshy-v7.1",
          "name": "Meshy 7.1",
          "provider": "Meshy",
          "rank": 5,
          "score": 1334
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1231,
            "to": 1232
          }
        },
        {
          "type": "model-added",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "hunyuan3d-3.1-pro",
          "name": "Hunyuan3D v3.1 Pro",
          "provider": "Tencent",
          "rank": 11,
          "score": 1116
        },
        {
          "type": "model-removed",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "meshy-7.1",
          "name": "Meshy 7.1",
          "provider": "Meshy",
          "rank": 5,
          "score": 1334
        },
        {
          "type": "model-removed",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "hunyuan-3d-v3.1-pro",
          "name": "Hunyuan 3D v3.1 Pro",
          "provider": "Tencent",
          "rank": 11,
          "score": 1116
        },
        {
          "type": "board-updated",
          "boardId": "rapidata-code-3d",
          "boardTitle": "文字转 Three.js",
          "field": "officialDate",
          "from": "2026-11-26",
          "to": "2026-11-27"
        },
        {
          "type": "model-added",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "kling-4.0",
          "name": "Kling 4.0",
          "provider": "KlingAI",
          "rank": 11,
          "score": 1144
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "flux-3",
          "name": "FLUX 3",
          "provider": "Black Forest Labs",
          "rank": {
            "from": 11,
            "to": 12
          },
          "score": {
            "from": 1138,
            "to": 1138
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "skyreels-v4",
          "name": "SkyReels V4",
          "provider": "Skywork AI",
          "rank": {
            "from": 12,
            "to": 13
          },
          "score": {
            "from": 1136,
            "to": 1136
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "seedance-2.0",
          "name": "Dreamina Seedance 2.0",
          "provider": "ByteDance",
          "rank": {
            "from": 13,
            "to": 14
          },
          "score": {
            "from": 1135,
            "to": 1135
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "p-video-2-pro",
          "name": "P-Video-2-Pro",
          "provider": "Pruna AI",
          "rank": {
            "from": 14,
            "to": 15
          },
          "score": {
            "from": 1129,
            "to": 1129
          }
        },
        {
          "type": "model-removed",
          "boardId": "aa-t2v",
          "boardTitle": "文生视频 · 有声",
          "modelId": "gemini-omni-1.1-flash",
          "name": "Gemini Omni Flash 1.1",
          "provider": "Google",
          "rank": 15,
          "score": 1124
        },
        {
          "type": "model-added",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "kling-4.0",
          "name": "Kling 4.0",
          "provider": "KlingAI",
          "rank": 6,
          "score": 1139
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "minimax-h3-768p",
          "name": "MiniMax H3 (768p)",
          "provider": "MiniMax",
          "rank": {
            "from": 6,
            "to": 7
          },
          "score": {
            "from": 1135,
            "to": 1135
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "seedance-2.5-flash-720p",
          "name": "Dreamina Seedance 2.5 Flash (720p)",
          "provider": "ByteDance",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1135,
            "to": 1135
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "skyreels-v4",
          "name": "SkyReels V4",
          "provider": "Skywork AI",
          "rank": {
            "from": 8,
            "to": 9
          },
          "score": {
            "from": 1123,
            "to": 1123
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "heygen-video-1",
          "name": "HeyGen Video 1",
          "provider": "HeyGen",
          "rank": {
            "from": 9,
            "to": 10
          },
          "score": {
            "from": 1123,
            "to": 1123
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "hyperflow-h3",
          "name": "Hyperflow H3",
          "provider": "Video Rebirth",
          "rank": {
            "from": 10,
            "to": 11
          },
          "score": {
            "from": 1120,
            "to": 1120
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "p-video-2-pro",
          "name": "P-Video-2-Pro",
          "provider": "Pruna AI",
          "rank": {
            "from": 11,
            "to": 12
          },
          "score": {
            "from": 1118,
            "to": 1118
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "minimax-h3-max",
          "name": "MiniMax H3 Max",
          "provider": "Fal",
          "rank": {
            "from": 12,
            "to": 13
          },
          "score": {
            "from": 1117,
            "to": 1117
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "pika-h3-flex",
          "name": "Pika H3 Flex",
          "provider": "Pika Art",
          "rank": {
            "from": 13,
            "to": 14
          },
          "score": {
            "from": 1116,
            "to": 1116
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "wan-3.0",
          "name": "Wan 3.0",
          "provider": "Alibaba",
          "rank": {
            "from": 14,
            "to": 15
          },
          "score": {
            "from": 1110,
            "to": 1110
          }
        },
        {
          "type": "model-removed",
          "boardId": "aa-i2v",
          "boardTitle": "图生视频 · 有声",
          "modelId": "hidream-o1-video-1.0",
          "name": "HiDream-O1-Video-1.0",
          "provider": "HiDream",
          "rank": 15,
          "score": 1100
        }
      ]
    },
    {
      "id": "2026-11-28T18-58Z",
      "checkedAt": "2026-11-29T02:58:48+08:00",
      "checkedBy": "OpenAI Codex",
      "summary": "完整核验 35 个榜单；更新 DesignArena 七榜、Spline、Artificial Analysis 两个图像榜与 Rapidata 官方日期，7 个无法完整复现当前全字段的榜单沿用上期。",
      "baseline": false,
      "previousId": "2026-11-27T19-01Z",
      "boardCount": 35,
      "rowCount": 498,
      "modelCount": 160,
      "carriedForwardBoards": [
        "webdev-overall",
        "webdev-games",
        "webdev-html",
        "webdev-react",
        "arena-image-webdev",
        "lmarena-text",
        "arena-t2v"
      ],
      "carriedForwardDetails": [
        {
          "id": "webdev-overall",
          "title": "Arena WebDev 综合榜",
          "url": "https://arena.ai/leaderboard/code/webdev",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前人类评测顺序、榜首分数与总票数，但页面混入 AutoEval 行，且本次无法稳定取得人类前 15 名全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-games",
          "title": "游戏开发",
          "url": "https://arena.ai/leaderboard/code/webdev/gaming",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-html",
          "title": "HTML",
          "url": "https://arena.ai/leaderboard/code/webdev/html",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序已经变化及部分分数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-react",
          "title": "React",
          "url": "https://arena.ai/leaderboard/code/webdev/react",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序及榜首分数已经变化，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-image-webdev",
          "title": "截图转前端",
          "url": "https://arena.ai/leaderboard/code/image-to-webdev",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-20 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "lmarena-text",
          "title": "综合文本",
          "url": "https://arena.ai/leaderboard/chat/text",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-22 的当前前 15 名顺序与部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-t2v",
          "title": "文生视频",
          "url": "https://arena.ai/leaderboard/video/text-to-video",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-08 的当前前 15 名顺序已经变化及部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        }
      ],
      "newModels": [],
      "counts": {
        "board-added": 0,
        "board-removed": 0,
        "board-updated": 10,
        "model-added": 1,
        "model-removed": 1,
        "model-moved": 91
      },
      "changes": [
        {
          "type": "board-updated",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "field": "officialDate",
          "from": "2026-11-28 03:19 JST",
          "to": "2026-11-29 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1406,
            "to": 1407
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "qwen4-max",
          "name": "Qwen4-Max",
          "provider": "Alibaba",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1366,
            "to": 1365
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 8,
            "to": 7
          },
          "score": {
            "from": 1322,
            "to": 1323
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 7,
            "to": 8
          },
          "score": {
            "from": 1323,
            "to": 1323
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1317,
            "to": 1315
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "qwen3.8-max",
          "name": "Qwen3.8 Max",
          "provider": "Alibaba",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1304,
            "to": 1303
          }
        },
        {
          "type": "model-moved",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1300,
            "to": 1301
          }
        },
        {
          "type": "model-added",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": 15,
          "score": 1287
        },
        {
          "type": "model-removed",
          "boardId": "designarena-agentic",
          "boardTitle": "DesignArena 代理任务综合",
          "modelId": "hy4",
          "name": "Hy4",
          "provider": "Meta",
          "rank": 15,
          "score": 1293
        },
        {
          "type": "board-updated",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "field": "officialDate",
          "from": "2026-11-28 03:18 JST",
          "to": "2026-11-29 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1464,
            "to": 1462
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1447,
            "to": 1448
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 9,
            "to": 8
          },
          "score": {
            "from": 1433,
            "to": 1433
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 8,
            "to": 9
          },
          "score": {
            "from": 1434,
            "to": 1429
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-overall",
          "boardTitle": "单轮 HTML 综合",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1400,
            "to": 1401
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "field": "officialDate",
          "from": "2026-11-28 03:18 JST",
          "to": "2026-11-29 03:17 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1311,
            "to": 1312
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1293,
            "to": 1295
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1285,
            "to": 1286
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1",
          "provider": "Anthropic",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1285,
            "to": 1286
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1261,
            "to": 1262
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1254,
            "to": 1256
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-5",
          "name": "Claude Opus 5",
          "provider": "Anthropic",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1235,
            "to": 1236
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-fable-5",
          "name": "Claude Fable 5",
          "provider": "Anthropic",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1234,
            "to": 1235
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "grok-4.6",
          "name": "Grok 4.6",
          "provider": "xAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1214,
            "to": 1215
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1213,
            "to": 1214
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "muse-spark-1.2",
          "name": "Muse Spark 1.2",
          "provider": "Meta",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1207,
            "to": 1208
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-sonnet-5",
          "name": "Claude Sonnet 5",
          "provider": "Anthropic",
          "rank": {
            "from": 14,
            "to": 14
          },
          "score": {
            "from": 1202,
            "to": 1203
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-front",
          "boardTitle": "代理式网站设计",
          "modelId": "claude-opus-4.8",
          "name": "Claude Opus 4.8",
          "provider": "Anthropic",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1197,
            "to": 1198
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "field": "officialDate",
          "from": "2026-11-28 03:17 JST",
          "to": "2026-11-29 03:16 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "arrow-2-telos",
          "name": "Arrow 2 Telos",
          "provider": "QuiverAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1540,
            "to": 1537
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1468,
            "to": 1467
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1461,
            "to": 1460
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1399,
            "to": 1405
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1384,
            "to": 1390
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1370,
            "to": 1371
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1369,
            "to": 1370
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6.1-terra",
          "name": "GPT-6.1 Terra",
          "provider": "OpenAI",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1361,
            "to": 1363
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 Max",
          "provider": "Meta",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1359,
            "to": 1358
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "claude-opus-5",
          "name": "Claude Opus 5",
          "provider": "Anthropic",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1354,
            "to": 1355
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-svg",
          "boardTitle": "SVG 图形",
          "modelId": "gpt-6-sol",
          "name": "GPT-6 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1349,
            "to": 1348
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "field": "officialDate",
          "from": "2026-11-28 03:16 JST",
          "to": "2026-11-29 03:15 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "playyy",
          "name": "Playyy",
          "provider": "Playyy",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1300,
            "to": 1301
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5 Claude Code",
          "provider": "Anthropic",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1293,
            "to": 1292
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "moda",
          "name": "Moda",
          "provider": "Moda",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1251,
            "to": 1252
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "replit",
          "name": "Replit",
          "provider": "Replit",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1239,
            "to": 1238
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-slides",
          "boardTitle": "演示文稿",
          "modelId": "manus-1.6",
          "name": "Manus 1.6",
          "provider": "Manus",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1219,
            "to": 1220
          }
        },
        {
          "type": "board-updated",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "field": "officialDate",
          "from": "2026-11-27",
          "to": "2026-11-28"
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon",
          "provider": "Google",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1641,
            "to": 1640
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon",
          "provider": "Google",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1584,
            "to": 1583
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1583,
            "to": 1582
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 6,
            "to": 5
          },
          "score": {
            "from": 1575,
            "to": 1575
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 6
          },
          "score": {
            "from": 1576,
            "to": 1575
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen",
          "provider": "Google",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1569,
            "to": 1570
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1492,
            "to": 1491
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1466,
            "to": 1467
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "glm-5.3",
          "name": "GLM 5.3",
          "provider": "Zhipu AI",
          "rank": {
            "from": 16,
            "to": 16
          },
          "score": {
            "from": 1348,
            "to": 1349
          }
        },
        {
          "type": "model-moved",
          "boardId": "spline-3d",
          "boardTitle": "Spline 交互场景",
          "modelId": "deepseek-v4-pro",
          "name": "DeepSeek V4 Pro",
          "provider": "DeepSeek",
          "rank": {
            "from": 17,
            "to": 17
          },
          "score": {
            "from": 1310,
            "to": 1311
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "field": "officialDate",
          "from": "2026-11-28 03:16 JST",
          "to": "2026-11-29 03:16 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1517,
            "to": 1515
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-sol",
          "name": "GPT-6.2 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1466,
            "to": 1464
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "qwen4-max",
          "name": "Qwen4-Max",
          "provider": "Alibaba",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1430,
            "to": 1431
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra",
          "provider": "OpenAI",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1426,
            "to": 1427
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "kimi-k3.1-pro",
          "name": "Kimi K3.1 Pro",
          "provider": "Moonshot",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1422,
            "to": 1420
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "muse-wonder",
          "name": "Muse Wonder (max)",
          "provider": "Meta",
          "rank": {
            "from": 12,
            "to": 11
          },
          "score": {
            "from": 1418,
            "to": 1419
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-3d",
          "boardTitle": "单轮 3D 设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol",
          "provider": "OpenAI",
          "rank": {
            "from": 11,
            "to": 12
          },
          "score": {
            "from": 1418,
            "to": 1418
          }
        },
        {
          "type": "board-updated",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "field": "officialDate",
          "from": "2026-11-28 03:18 JST",
          "to": "2026-11-29 03:18 JST"
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "claude-opus-5.5",
          "name": "Claude Opus 5.5 (max)",
          "provider": "Anthropic",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1378,
            "to": 1370
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1377,
            "to": 1369
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1348,
            "to": 1341
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gemini-4-argon",
          "name": "Gemini 4 Argon",
          "provider": "Google",
          "rank": {
            "from": 4,
            "to": 4
          },
          "score": {
            "from": 1340,
            "to": 1333
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "meshy-v7.1",
          "name": "Meshy 7.1",
          "provider": "Meshy",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1334,
            "to": 1327
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "claude-sonnet-5.5",
          "name": "Claude Sonnet 5.5",
          "provider": "Anthropic",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1232,
            "to": 1226
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gemini-3.8-flash",
          "name": "Gemini 3.8 Flash",
          "provider": "Google",
          "rank": {
            "from": 7,
            "to": 7
          },
          "score": {
            "from": 1152,
            "to": 1147
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "tripo-h3.1",
          "name": "Tripo H3.1",
          "provider": "VAST",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1122,
            "to": 1118
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "kimi-k3",
          "name": "Kimi K3",
          "provider": "Moonshot",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1121,
            "to": 1117
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "muse-wonder",
          "name": "Muse Wonder (max)",
          "provider": "Meta",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1121,
            "to": 1116
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "hunyuan3d-3.1-pro",
          "name": "Hunyuan3D v3.1 Pro",
          "provider": "Tencent",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1116,
            "to": 1112
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "gpt-5.6-sol",
          "name": "GPT-5.6 Sol (xhigh)",
          "provider": "OpenAI",
          "rank": {
            "from": 13,
            "to": 12
          },
          "score": {
            "from": 1103,
            "to": 1111
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "grok-4.6",
          "name": "Grok 4.6",
          "provider": "xAI",
          "rank": {
            "from": 12,
            "to": 13
          },
          "score": {
            "from": 1113,
            "to": 1109
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "rodin-gen-2.5",
          "name": "Rodin Gen-2.5",
          "provider": "Deemos",
          "rank": {
            "from": 15,
            "to": 14
          },
          "score": {
            "from": 1096,
            "to": 1093
          }
        },
        {
          "type": "model-moved",
          "boardId": "da-blender",
          "boardTitle": "Blender 设计",
          "modelId": "muse-spark-1.3",
          "name": "Muse Spark 1.3 (xhigh)",
          "provider": "Meta",
          "rank": {
            "from": 14,
            "to": 15
          },
          "score": {
            "from": 1098,
            "to": 1093
          }
        },
        {
          "type": "board-updated",
          "boardId": "rapidata-image-3d",
          "boardTitle": "图生 3D 资产",
          "field": "officialDate",
          "from": "2026-11-26",
          "to": "2026-11-28"
        },
        {
          "type": "board-updated",
          "boardId": "rapidata-code-3d",
          "boardTitle": "文字转 Three.js",
          "field": "officialDate",
          "from": "2026-11-27",
          "to": "2026-11-28"
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2.6-sunburst",
          "name": "GPT Image 2.6 Sunburst (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1264,
            "to": 1266
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2.6-flare",
          "name": "GPT Image 2.6 Flare (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 3,
            "to": 3
          },
          "score": {
            "from": 1226,
            "to": 1227
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "gpt-image-2",
          "name": "GPT Image 2 (high)",
          "provider": "OpenAI",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1196,
            "to": 1197
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "nano-banana-2.1",
          "name": "Nano Banana 2.1",
          "provider": "Google",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1175,
            "to": 1174
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "grok-imagine-image-2.0",
          "name": "Grok Imagine Image 2.0",
          "provider": "xAI",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1168,
            "to": 1169
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "mai-image-2.6",
          "name": "MAI-Image-2.6",
          "provider": "Microsoft",
          "rank": {
            "from": 10,
            "to": 10
          },
          "score": {
            "from": 1167,
            "to": 1166
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "mai-image-2.7-flash",
          "name": "MAI-Image-2.7-Flash",
          "provider": "Microsoft",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1160,
            "to": 1161
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-t2i",
          "boardTitle": "生图",
          "modelId": "canva-craft",
          "name": "Canva Craft",
          "provider": "Canva",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1158,
            "to": 1157
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "mai-image-2.7",
          "name": "MAI-Image-2.7",
          "provider": "Microsoft",
          "rank": {
            "from": 1,
            "to": 1
          },
          "score": {
            "from": 1217,
            "to": 1218
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "gpt-image-2.6-sunburst",
          "name": "GPT Image 2.6 Sunburst (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 2,
            "to": 2
          },
          "score": {
            "from": 1212,
            "to": 1211
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "gpt-image-2.5-flare",
          "name": "GPT Image 2.5 Flare (max)",
          "provider": "OpenAI",
          "rank": {
            "from": 5,
            "to": 5
          },
          "score": {
            "from": 1187,
            "to": 1186
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "kling-image-4.0",
          "name": "Kling Image 4.0",
          "provider": "Kuaishou",
          "rank": {
            "from": 6,
            "to": 6
          },
          "score": {
            "from": 1184,
            "to": 1185
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "seedream-5.5",
          "name": "Seedream 5.5",
          "provider": "ByteDance",
          "rank": {
            "from": 8,
            "to": 8
          },
          "score": {
            "from": 1159,
            "to": 1158
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "krea-3-ultra",
          "name": "Krea 3 (Ultra)",
          "provider": "Krea",
          "rank": {
            "from": 9,
            "to": 9
          },
          "score": {
            "from": 1155,
            "to": 1154
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "mai-image-2.6",
          "name": "MAI-Image-2.6",
          "provider": "Microsoft",
          "rank": {
            "from": 11,
            "to": 11
          },
          "score": {
            "from": 1152,
            "to": 1151
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "mai-image-2.6-flash",
          "name": "MAI-Image-2.6-Flash",
          "provider": "Microsoft",
          "rank": {
            "from": 12,
            "to": 12
          },
          "score": {
            "from": 1147,
            "to": 1146
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "gpt-image-2",
          "name": "GPT Image 2 (high)",
          "provider": "OpenAI",
          "rank": {
            "from": 13,
            "to": 13
          },
          "score": {
            "from": 1140,
            "to": 1141
          }
        },
        {
          "type": "model-moved",
          "boardId": "aa-edit",
          "boardTitle": "改图",
          "modelId": "seedream-5.0-pro",
          "name": "Seedream 5.0 Pro",
          "provider": "ByteDance",
          "rank": {
            "from": 15,
            "to": 15
          },
          "score": {
            "from": 1132,
            "to": 1133
          }
        }
      ]
    },
    {
      "id": "2026-11-29T15-50Z",
      "checkedAt": "2026-11-30T00:50:16+09:00",
      "checkedBy": "Codex · OpenArt Arena 官方榜单核验",
      "summary": "视频分类新增 OpenArt Arena 商业广告榜（Ads），收录官方详情榜全部 11 个模型。",
      "baseline": false,
      "previousId": "2026-11-28T18-58Z",
      "boardCount": 36,
      "rowCount": 509,
      "modelCount": 160,
      "carriedForwardBoards": [
        "webdev-overall",
        "webdev-games",
        "webdev-html",
        "webdev-react",
        "arena-image-webdev",
        "designarena-agentic",
        "da-overall",
        "da-front",
        "contra-fdb",
        "asage-designbench",
        "openart-graphic-design-image",
        "da-svg",
        "da-slides",
        "aa-3d",
        "spline-3d",
        "da-3d",
        "da-blender",
        "rapidata-image-3d",
        "rapidata-code-3d",
        "lmarena-text",
        "arena-creative-writing",
        "arena-t2i",
        "lmarena-art",
        "arena-commercial-image",
        "aa-t2i",
        "lmarena-edit",
        "arena-multi-image-edit",
        "aa-edit",
        "arena-t2v",
        "arena-i2v",
        "aa-t2v",
        "aa-i2v",
        "openart-film-video",
        "openart-motion-design-video",
        "arena-video-edit"
      ],
      "carriedForwardDetails": [
        {
          "id": "webdev-overall",
          "title": "Arena WebDev 综合榜",
          "url": "https://arena.ai/leaderboard/code/webdev",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前人类评测顺序、榜首分数与总票数，但页面混入 AutoEval 行，且本次无法稳定取得人类前 15 名全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-games",
          "title": "游戏开发",
          "url": "https://arena.ai/leaderboard/code/webdev/gaming",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-html",
          "title": "HTML",
          "url": "https://arena.ai/leaderboard/code/webdev/html",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序已经变化及部分分数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-react",
          "title": "React",
          "url": "https://arena.ai/leaderboard/code/webdev/react",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序及榜首分数已经变化，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-image-webdev",
          "title": "截图转前端",
          "url": "https://arena.ai/leaderboard/code/image-to-webdev",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-20 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "designarena-agentic",
          "title": "DesignArena 代理任务综合",
          "url": "https://www.designarena.ai/leaderboard?section=overall-agentic&tab=overall",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-overall",
          "title": "单轮 HTML 综合",
          "url": "https://www.designarena.ai/leaderboard?board=code&section=overall",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-front",
          "title": "代理式网站设计",
          "url": "https://www.designarena.ai/leaderboard?board=webapps&section=website",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "contra-fdb",
          "title": "真实网站设计",
          "url": "https://contralabs.com/frontierdesign/leaderboard",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "asage-designbench",
          "title": "品牌与平面设计",
          "url": "https://www.asage.ai/research/designbench/",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "openart-graphic-design-image",
          "title": "平面设计偏好",
          "url": "https://openart.ai/arena/leaderboard#board-graphic-design-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-svg",
          "title": "SVG 图形",
          "url": "https://www.designarena.ai/leaderboard/svgs",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-slides",
          "title": "演示文稿",
          "url": "https://www.designarena.ai/leaderboard/slides",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-3d",
          "title": "3D 场景",
          "url": "https://artificialanalysis.ai/evaluations/aa-3d/",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "spline-3d",
          "title": "Spline 交互场景",
          "url": "https://spline.design/arena",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-3d",
          "title": "单轮 3D 设计",
          "url": "https://www.designarena.ai/leaderboard/3d-design",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-blender",
          "title": "Blender 设计",
          "url": "https://www.designarena.ai/leaderboard?board=blender&section=3d",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "rapidata-image-3d",
          "title": "图生 3D 资产",
          "url": "https://www.benchmark.ai/image-to-3d",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "rapidata-code-3d",
          "title": "文字转 Three.js",
          "url": "https://www.benchmark.ai/text-to-3d-code",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "lmarena-text",
          "title": "综合文本",
          "url": "https://arena.ai/leaderboard/chat/text",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-22 的当前前 15 名顺序与部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-creative-writing",
          "title": "创意写作",
          "url": "https://arena.ai/leaderboard/chat/text/creative-writing",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-t2i",
          "title": "文生图总榜",
          "url": "https://arena.ai/leaderboard/image/text-to-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "lmarena-art",
          "title": "艺术生图",
          "url": "https://arena.ai/leaderboard/image/text-to-image/art",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-commercial-image",
          "title": "商品与品牌生图",
          "url": "https://arena.ai/leaderboard/image/text-to-image/commercial-design",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-t2i",
          "title": "生图",
          "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "lmarena-edit",
          "title": "单图编辑",
          "url": "https://arena.ai/leaderboard/image/image-edit/single-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-multi-image-edit",
          "title": "多图编辑",
          "url": "https://arena.ai/leaderboard/image/image-edit/multi-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-edit",
          "title": "改图",
          "url": "https://artificialanalysis.ai/image/leaderboard/editing",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-t2v",
          "title": "文生视频",
          "url": "https://arena.ai/leaderboard/video/text-to-video",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-08 的当前前 15 名顺序已经变化及部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-i2v",
          "title": "图生视频",
          "url": "https://arena.ai/leaderboard/video/image-to-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-t2v",
          "title": "文生视频 · 有声",
          "url": "https://artificialanalysis.ai/video/leaderboard/text-to-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-i2v",
          "title": "图生视频 · 有声",
          "url": "https://artificialanalysis.ai/video/leaderboard/image-to-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "openart-film-video",
          "title": "影视视频",
          "url": "https://openart.ai/arena/leaderboard#board-film-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "openart-motion-design-video",
          "title": "动态设计",
          "url": "https://openart.ai/arena/leaderboard#board-motion-design-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-video-edit",
          "title": "视频编辑",
          "url": "https://arena.ai/leaderboard/video/video-edit",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      ],
      "newModels": [],
      "counts": {
        "board-added": 1,
        "board-removed": 0,
        "board-updated": 0,
        "model-added": 0,
        "model-removed": 0,
        "model-moved": 0
      },
      "changes": [
        {
          "type": "board-added",
          "boardId": "openart-ads-video",
          "boardTitle": "商业广告",
          "rows": 11
        }
      ]
    },
    {
      "id": "2026-12-01T02-25Z",
      "checkedAt": "2026-12-01T11:25:17+09:00",
      "checkedBy": "Codex · LMArena 官方榜单核验",
      "summary": "新增 LMArena 网页 3D 应用榜，首页 3D 代表榜改为展示该榜前三。",
      "baseline": false,
      "previousId": "2026-11-29T15-50Z",
      "boardCount": 37,
      "rowCount": 512,
      "modelCount": 160,
      "carriedForwardBoards": [
        "webdev-overall",
        "webdev-games",
        "webdev-html",
        "webdev-react",
        "arena-image-webdev",
        "designarena-agentic",
        "da-overall",
        "da-front",
        "contra-fdb",
        "asage-designbench",
        "openart-graphic-design-image",
        "da-svg",
        "da-slides",
        "aa-3d",
        "spline-3d",
        "da-3d",
        "da-blender",
        "rapidata-image-3d",
        "rapidata-code-3d",
        "lmarena-text",
        "arena-creative-writing",
        "arena-t2i",
        "lmarena-art",
        "arena-commercial-image",
        "aa-t2i",
        "lmarena-edit",
        "arena-multi-image-edit",
        "aa-edit",
        "arena-t2v",
        "arena-i2v",
        "aa-t2v",
        "aa-i2v",
        "openart-ads-video",
        "openart-film-video",
        "openart-motion-design-video",
        "arena-video-edit"
      ],
      "carriedForwardDetails": [
        {
          "id": "webdev-overall",
          "title": "Arena WebDev 综合榜",
          "url": "https://arena.ai/leaderboard/code/webdev",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前人类评测顺序、榜首分数与总票数，但页面混入 AutoEval 行，且本次无法稳定取得人类前 15 名全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-games",
          "title": "游戏开发",
          "url": "https://arena.ai/leaderboard/code/webdev/gaming",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-html",
          "title": "HTML",
          "url": "https://arena.ai/leaderboard/code/webdev/html",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序已经变化及部分分数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-react",
          "title": "React",
          "url": "https://arena.ai/leaderboard/code/webdev/react",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序及榜首分数已经变化，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-image-webdev",
          "title": "截图转前端",
          "url": "https://arena.ai/leaderboard/code/image-to-webdev",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-20 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "designarena-agentic",
          "title": "DesignArena 代理任务综合",
          "url": "https://www.designarena.ai/leaderboard?section=overall-agentic&tab=overall",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-overall",
          "title": "单轮 HTML 综合",
          "url": "https://www.designarena.ai/leaderboard?board=code&section=overall",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-front",
          "title": "代理式网站设计",
          "url": "https://www.designarena.ai/leaderboard?board=webapps&section=website",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "contra-fdb",
          "title": "真实网站设计",
          "url": "https://contralabs.com/frontierdesign/leaderboard",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "asage-designbench",
          "title": "品牌与平面设计",
          "url": "https://www.asage.ai/research/designbench/",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "openart-graphic-design-image",
          "title": "平面设计偏好",
          "url": "https://openart.ai/arena/leaderboard#board-graphic-design-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-svg",
          "title": "SVG 图形",
          "url": "https://www.designarena.ai/leaderboard/svgs",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-slides",
          "title": "演示文稿",
          "url": "https://www.designarena.ai/leaderboard/slides",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-3d",
          "title": "3D 场景",
          "url": "https://artificialanalysis.ai/evaluations/aa-3d/",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "spline-3d",
          "title": "Spline 交互场景",
          "url": "https://spline.design/arena",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-3d",
          "title": "单轮 3D 设计",
          "url": "https://www.designarena.ai/leaderboard/3d-design",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-blender",
          "title": "Blender 设计",
          "url": "https://www.designarena.ai/leaderboard?board=blender&section=3d",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "rapidata-image-3d",
          "title": "图生 3D 资产",
          "url": "https://www.benchmark.ai/image-to-3d",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "rapidata-code-3d",
          "title": "文字转 Three.js",
          "url": "https://www.benchmark.ai/text-to-3d-code",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "lmarena-text",
          "title": "综合文本",
          "url": "https://arena.ai/leaderboard/chat/text",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-22 的当前前 15 名顺序与部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-creative-writing",
          "title": "创意写作",
          "url": "https://arena.ai/leaderboard/chat/text/creative-writing",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-t2i",
          "title": "文生图总榜",
          "url": "https://arena.ai/leaderboard/image/text-to-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "lmarena-art",
          "title": "艺术生图",
          "url": "https://arena.ai/leaderboard/image/text-to-image/art",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-commercial-image",
          "title": "商品与品牌生图",
          "url": "https://arena.ai/leaderboard/image/text-to-image/commercial-design",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-t2i",
          "title": "生图",
          "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "lmarena-edit",
          "title": "单图编辑",
          "url": "https://arena.ai/leaderboard/image/image-edit/single-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-multi-image-edit",
          "title": "多图编辑",
          "url": "https://arena.ai/leaderboard/image/image-edit/multi-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-edit",
          "title": "改图",
          "url": "https://artificialanalysis.ai/image/leaderboard/editing",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-t2v",
          "title": "文生视频",
          "url": "https://arena.ai/leaderboard/video/text-to-video",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-08 的当前前 15 名顺序已经变化及部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-i2v",
          "title": "图生视频",
          "url": "https://arena.ai/leaderboard/video/image-to-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-t2v",
          "title": "文生视频 · 有声",
          "url": "https://artificialanalysis.ai/video/leaderboard/text-to-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-i2v",
          "title": "图生视频 · 有声",
          "url": "https://artificialanalysis.ai/video/leaderboard/image-to-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "openart-ads-video",
          "title": "商业广告",
          "url": "https://openart.ai/arena/leaderboard#board-ads-video",
          "from": "2026-11-29T15-50Z",
          "reason": "本次核验聚焦 LMArena 网页 3D 应用榜。"
        },
        {
          "id": "openart-film-video",
          "title": "影视视频",
          "url": "https://openart.ai/arena/leaderboard#board-film-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "openart-motion-design-video",
          "title": "动态设计",
          "url": "https://openart.ai/arena/leaderboard#board-motion-design-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-video-edit",
          "title": "视频编辑",
          "url": "https://arena.ai/leaderboard/video/video-edit",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      ],
      "newModels": [],
      "counts": {
        "board-added": 1,
        "board-removed": 0,
        "board-updated": 0,
        "model-added": 0,
        "model-removed": 0,
        "model-moved": 0
      },
      "changes": [
        {
          "type": "board-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "rows": 3
        }
      ]
    },
    {
      "id": "2026-12-01T02-40Z",
      "checkedAt": "2026-12-01T11:40:39+09:00",
      "checkedBy": "Codex · LMArena 榜单同步",
      "summary": "同步 LMArena 网页 3D 应用榜的官方前 15 名及置信区间。",
      "baseline": false,
      "previousId": "2026-12-01T02-25Z",
      "boardCount": 37,
      "rowCount": 524,
      "modelCount": 160,
      "carriedForwardBoards": [
        "webdev-overall",
        "webdev-games",
        "webdev-html",
        "webdev-react",
        "arena-image-webdev",
        "designarena-agentic",
        "da-overall",
        "da-front",
        "contra-fdb",
        "asage-designbench",
        "openart-graphic-design-image",
        "da-svg",
        "da-slides",
        "aa-3d",
        "spline-3d",
        "da-3d",
        "da-blender",
        "rapidata-image-3d",
        "rapidata-code-3d",
        "lmarena-text",
        "arena-creative-writing",
        "arena-t2i",
        "lmarena-art",
        "arena-commercial-image",
        "aa-t2i",
        "lmarena-edit",
        "arena-multi-image-edit",
        "aa-edit",
        "arena-t2v",
        "arena-i2v",
        "aa-t2v",
        "aa-i2v",
        "openart-ads-video",
        "openart-film-video",
        "openart-motion-design-video",
        "arena-video-edit"
      ],
      "carriedForwardDetails": [
        {
          "id": "webdev-overall",
          "title": "Arena WebDev 综合榜",
          "url": "https://arena.ai/leaderboard/code/webdev",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前人类评测顺序、榜首分数与总票数，但页面混入 AutoEval 行，且本次无法稳定取得人类前 15 名全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-games",
          "title": "游戏开发",
          "url": "https://arena.ai/leaderboard/code/webdev/gaming",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-html",
          "title": "HTML",
          "url": "https://arena.ai/leaderboard/code/webdev/html",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序已经变化及部分分数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "webdev-react",
          "title": "React",
          "url": "https://arena.ai/leaderboard/code/webdev/react",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-23 的当前前 15 名顺序及榜首分数已经变化，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-image-webdev",
          "title": "截图转前端",
          "url": "https://arena.ai/leaderboard/code/image-to-webdev",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-20 的当前前 15 名顺序、榜首分数与总票数，但本次仍无法稳定取得全部分数、置信区间和票数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "designarena-agentic",
          "title": "DesignArena 代理任务综合",
          "url": "https://www.designarena.ai/leaderboard?section=overall-agentic&tab=overall",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-overall",
          "title": "单轮 HTML 综合",
          "url": "https://www.designarena.ai/leaderboard?board=code&section=overall",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-front",
          "title": "代理式网站设计",
          "url": "https://www.designarena.ai/leaderboard?board=webapps&section=website",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "contra-fdb",
          "title": "真实网站设计",
          "url": "https://contralabs.com/frontierdesign/leaderboard",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "asage-designbench",
          "title": "品牌与平面设计",
          "url": "https://www.asage.ai/research/designbench/",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "openart-graphic-design-image",
          "title": "平面设计偏好",
          "url": "https://openart.ai/arena/leaderboard#board-graphic-design-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-svg",
          "title": "SVG 图形",
          "url": "https://www.designarena.ai/leaderboard/svgs",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-slides",
          "title": "演示文稿",
          "url": "https://www.designarena.ai/leaderboard/slides",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-3d",
          "title": "3D 场景",
          "url": "https://artificialanalysis.ai/evaluations/aa-3d/",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "spline-3d",
          "title": "Spline 交互场景",
          "url": "https://spline.design/arena",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-3d",
          "title": "单轮 3D 设计",
          "url": "https://www.designarena.ai/leaderboard/3d-design",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "da-blender",
          "title": "Blender 设计",
          "url": "https://www.designarena.ai/leaderboard?board=blender&section=3d",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "rapidata-image-3d",
          "title": "图生 3D 资产",
          "url": "https://www.benchmark.ai/image-to-3d",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "rapidata-code-3d",
          "title": "文字转 Three.js",
          "url": "https://www.benchmark.ai/text-to-3d-code",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "lmarena-text",
          "title": "综合文本",
          "url": "https://arena.ai/leaderboard/chat/text",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-22 的当前前 15 名顺序与部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-creative-writing",
          "title": "创意写作",
          "url": "https://arena.ai/leaderboard/chat/text/creative-writing",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-t2i",
          "title": "文生图总榜",
          "url": "https://arena.ai/leaderboard/image/text-to-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "lmarena-art",
          "title": "艺术生图",
          "url": "https://arena.ai/leaderboard/image/text-to-image/art",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-commercial-image",
          "title": "商品与品牌生图",
          "url": "https://arena.ai/leaderboard/image/text-to-image/commercial-design",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-t2i",
          "title": "生图",
          "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "lmarena-edit",
          "title": "单图编辑",
          "url": "https://arena.ai/leaderboard/image/image-edit/single-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-multi-image-edit",
          "title": "多图编辑",
          "url": "https://arena.ai/leaderboard/image/image-edit/multi-image",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-edit",
          "title": "改图",
          "url": "https://artificialanalysis.ai/image/leaderboard/editing",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-t2v",
          "title": "文生视频",
          "url": "https://arena.ai/leaderboard/video/text-to-video",
          "from": "2026-11-27T19-01Z",
          "reason": "官方页面可确认 2026-11-08 的当前前 15 名顺序已经变化及部分模型分数，但未稳定展示全部分数；保留上期完整行数据，避免混用不同截点字段。"
        },
        {
          "id": "arena-i2v",
          "title": "图生视频",
          "url": "https://arena.ai/leaderboard/video/image-to-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-t2v",
          "title": "文生视频 · 有声",
          "url": "https://artificialanalysis.ai/video/leaderboard/text-to-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "aa-i2v",
          "title": "图生视频 · 有声",
          "url": "https://artificialanalysis.ai/video/leaderboard/image-to-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "openart-ads-video",
          "title": "商业广告",
          "url": "https://openart.ai/arena/leaderboard#board-ads-video",
          "from": "2026-11-29T15-50Z",
          "reason": "本次核验聚焦 LMArena 网页 3D 应用榜。"
        },
        {
          "id": "openart-film-video",
          "title": "影视视频",
          "url": "https://openart.ai/arena/leaderboard#board-film-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "openart-motion-design-video",
          "title": "动态设计",
          "url": "https://openart.ai/arena/leaderboard#board-motion-design-video",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        },
        {
          "id": "arena-video-edit",
          "title": "视频编辑",
          "url": "https://arena.ai/leaderboard/video/video-edit",
          "from": "2026-11-28T18-58Z",
          "reason": "本次为 OpenArt Ads 的增补核验，本榜数据沿用原核验结果。"
        }
      ],
      "newModels": [],
      "counts": {
        "board-added": 0,
        "board-removed": 0,
        "board-updated": 3,
        "model-added": 12,
        "model-removed": 0,
        "model-moved": 0
      },
      "changes": [
        {
          "type": "board-updated",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "field": "label",
          "from": "LMArena WebDev · 3D",
          "to": "Arena 3D · WebDev"
        },
        {
          "type": "board-updated",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "field": "coverage",
          "from": "收录官方前三名，原榜 94 个模型",
          "to": "收录官方前 15 名"
        },
        {
          "type": "board-updated",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "field": "method",
          "from": "两个匿名模型根据同一提示各自构建网页 3D 作品，由用户投票，得分通过 Bradley–Terry 模型计算。只计入明确要求 3D 输出的对局，官方页标注 101,087 票。",
          "to": "筛选 Code Arena 中用户明确要求生成 3D 内容的任务，覆盖网页、游戏、交互世界和模拟。用户盲选两个成品，Arena 使用 Bradley–Terry 模型计算得分。"
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "claude-sonnet-5.5-xhigh",
          "name": "Claude Sonnet 5.5 (xHigh)",
          "provider": "Anthropic",
          "rank": 4,
          "score": 1868
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "gemini-4-carbon",
          "name": "Gemini 4 Carbon (High)",
          "provider": "Google",
          "rank": 5,
          "score": 1842
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "gpt-6-astra",
          "name": "GPT-6 Astra (Max)",
          "provider": "OpenAI",
          "rank": 6,
          "score": 1835
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "gemini-4-neon",
          "name": "Gemini 4 Neon (xHigh)",
          "provider": "Google",
          "rank": 7,
          "score": 1832
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "qwen4-max",
          "name": "Qwen4-Max (xHigh)",
          "provider": "Alibaba",
          "rank": 8,
          "score": 1825
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "gpt-6.2-astra",
          "name": "GPT-6.2 Astra (Max)",
          "provider": "OpenAI",
          "rank": 9,
          "score": 1818
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "claude-sonnet-5.5-high",
          "name": "Claude Sonnet 5.5 (High)",
          "provider": "Anthropic",
          "rank": 10,
          "score": 1817
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "claude-fable-5.1",
          "name": "Claude Fable 5.1 (Max)",
          "provider": "Anthropic",
          "rank": 11,
          "score": 1808
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "gpt-6.1-sol",
          "name": "GPT-6.1 Sol (Max)",
          "provider": "OpenAI",
          "rank": 12,
          "score": 1802
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "gemini-4-hydrogen",
          "name": "Gemini 4 Hydrogen (xHigh)",
          "provider": "Google",
          "rank": 13,
          "score": 1769
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "muse-wonder-full",
          "name": "Muse Wonder Full (Max)",
          "provider": "Meta",
          "rank": 14,
          "score": 1764
        },
        {
          "type": "model-added",
          "boardId": "webdev-3d",
          "boardTitle": "网页 3D 应用",
          "modelId": "gpt-6.1-terra",
          "name": "GPT-6.1 Terra (Max)",
          "provider": "OpenAI",
          "rank": 15,
          "score": 1731
        }
      ]
    }
  ]
};
