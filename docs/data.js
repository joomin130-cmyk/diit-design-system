const COMPONENTS = [
  {
    "name": "AlertCard",
    "description": "경고, 안내 등 컨텍스트 메시지를 표시하는 카드/배너",
    "intent": "사용자에게 중요한 상태 변화나 필요한 조치를 알린다",
    "variants": {
      "inline": {
        "description": "콘텐츠 내 인라인 알림 (연결된 치식이 있어요)",
        "tokens": {
          "warning": {
            "background": "status.warning.bg",
            "text": "label.normal",
            "icon": "status.warning",
            "typography": "body.sm.regular"
          },
          "error": {
            "background": "status.error.bg",
            "text": "label.normal",
            "icon": "status.error",
            "typography": "body.sm.regular"
          },
          "info": {
            "background": "status.info.bg",
            "text": "label.normal",
            "icon": "status.info",
            "typography": "body.sm.regular"
          },
          "success": {
            "background": "status.success.bg",
            "text": "label.normal",
            "icon": "status.success",
            "typography": "body.sm.regular"
          }
        }
      },
      "top-banner": {
        "description": "페이지 상단 전체 너비 배너 (베타 안내 등)",
        "tokens": {
          "info": {
            "background": "primary.normal",
            "text": "static.white",
            "link": "static.white",
            "close-icon": "static.white",
            "typography": "body.sm.medium"
          }
        }
      }
    },
    "anatomy": {
      "inline": {
        "padding": "spacing.md",
        "radius": "radius.sm",
        "gap": "spacing.xs",
        "layout": "horizontal",
        "icon-size": 20,
        "alignment": "flex-start"
      },
      "top-banner": {
        "padding": {
          "horizontal": "spacing.lg",
          "vertical": "spacing.sm"
        },
        "layout": "horizontal",
        "justifyContent": "center",
        "close-button": {
          "position": "right",
          "size": 20
        }
      }
    },
    "constraints": [
      {
        "rule": "top-banner는 페이지당 최대 1개",
        "rationale": "다중 배너는 콘텐츠 영역을 과도하게 차지한다"
      },
      {
        "rule": "inline alert는 관련 콘텐츠 바로 아래에 배치",
        "rationale": "맥락과 가까워야 메시지가 효과적이다"
      },
      {
        "rule": "dismissible인 경우 닫기 버튼 필수",
        "rationale": "사용자가 인지한 후 화면 공간을 회복할 수 있어야 한다"
      }
    ]
  },
  {
    "name": "Avatar",
    "description": "사용자 프로필을 표시하는 아바타 컴포넌트",
    "intent": "현재 로그인된 사용자를 시각적으로 식별한다",
    "variants": {
      "image": {
        "description": "프로필 이미지가 있는 경우"
      },
      "initial": {
        "description": "이미지 없이 이니셜 표시 (김영 → 김)",
        "tokens": {
          "background": "primary.normal",
          "text": "static.white",
          "typography": "body.sm.semibold"
        }
      }
    },
    "sizes": {
      "small": {
        "size": 28,
        "fontSize": 11
      },
      "medium": {
        "size": 36,
        "fontSize": 14
      },
      "large": {
        "size": 44,
        "fontSize": 17
      }
    },
    "anatomy": {
      "container": {
        "radius": "radius.full",
        "overflow": "hidden"
      }
    },
    "sub-components": {
      "notification-bell": {
        "description": "알림 벨 아이콘 + 카운트 배지",
        "tokens": {
          "icon": "label.neutral",
          "icon-hover": "label.normal",
          "count-badge": {
            "background": "status.error",
            "text": "static.white",
            "typography": "caption.sm.bold",
            "radius": "radius.full",
            "minSize": 18,
            "position": "top-right",
            "offset": -4
          }
        }
      },
      "user-menu-trigger": {
        "description": "아바타 + 드롭다운 화살표",
        "tokens": {
          "arrow": "label.alternative",
          "gap": "spacing.xxs"
        }
      }
    },
    "constraints": [
      {
        "rule": "카운트 배지는 99 초과 시 '99+' 표시",
        "rationale": "3자리 이상은 배지 크기를 과도하게 키운다"
      },
      {
        "rule": "이니셜 아바타의 배경색은 사용자별 고정 — primary 또는 accent 컬러 순환",
        "rationale": "같은 사용자는 항상 같은 색으로 식별 가능해야 한다"
      }
    ]
  },
  {
    "name": "Badge",
    "description": "상태, 카테고리, 수량 등을 시각적으로 전달하는 레이블 컴포넌트",
    "intent": "정보의 상태나 분류를 한눈에 파악할 수 있게 한다",
    "variants": {
      "status": {
        "description": "작업 흐름 상태 표시 (요청됨, 작업중, 발송됨, 수거완료 등)",
        "tokens": {
          "requested": {
            "background": "status.info.bg",
            "text": "status.info",
            "rationale": "새로운 요청 — 파란색으로 주목"
          },
          "in-progress": {
            "background": "status.success.bg",
            "text": "status.success",
            "rationale": "진행 중 — 초록색으로 활성 상태"
          },
          "shipped": {
            "background": {
              "base": "#F9F0FB",
              "opacity": 1
            },
            "text": {
              "base": "#9C3EBB",
              "opacity": 1
            },
            "rationale": "발송됨 — 보라색으로 이동/전환 상태. accent.purple 계열",
            "palette_source": {
              "background": "violet-3",
              "text": "violet-9"
            }
          },
          "completed": {
            "background": "fill.normal",
            "text": "label.neutral",
            "rationale": "완료 — 시각적 무게를 낮춰 비활성화된 인상"
          }
        }
      },
      "alert": {
        "description": "긴급/마감 알림 (오늘, D-1 등)",
        "tokens": {
          "urgent": {
            "background": "transparent",
            "text": "status.error",
            "rationale": "긴급 — 빨간 텍스트로 즉각적인 주의 환기. 배경 없이 텍스트만으로 경고"
          },
          "approaching": {
            "background": "transparent",
            "text": "label.neutral",
            "rationale": "임박 — 회색으로 정보 전달. 긴급보다 낮은 강도"
          }
        }
      },
      "label": {
        "description": "일반 라벨/태그 (복합, 카테고리 등)",
        "tokens": {
          "default": {
            "background": "fill.normal",
            "text": "label.normal",
            "rationale": "기본 라벨 — 최소한의 시각적 강조"
          },
          "highlight": {
            "background": "status.error",
            "text": "static.white",
            "rationale": "강조 라벨 — 빨간 배경으로 특별 표시 (예: 복합)"
          }
        }
      }
    },
    "anatomy": {
      "container": {
        "padding": {
          "horizontal": "spacing.xs",
          "vertical": "spacing.xxs"
        },
        "radius": "radius.xs",
        "border": "border.none"
      },
      "text": {
        "typography": "caption.md.medium",
        "alignment": "center"
      }
    },
    "sizes": {
      "small": {
        "typography": "caption.sm.medium",
        "padding": {
          "horizontal": "spacing.xxs",
          "vertical": 2
        }
      },
      "medium": {
        "typography": "caption.md.medium",
        "padding": {
          "horizontal": "spacing.xs",
          "vertical": "spacing.xxs"
        }
      }
    },
    "constraints": [
      {
        "rule": "한 행/컨텍스트에 status badge는 최대 1개",
        "rationale": "복수의 상태 배지는 현재 상태를 혼란스럽게 한다"
      },
      {
        "rule": "alert.urgent는 마감일이 오늘이거나 지난 경우에만 사용",
        "rationale": "빨간색 남용은 경고 피로를 유발한다"
      }
    ]
  },
  {
    "name": "Calendar",
    "description": "날짜 선택 및 일정 확인을 위한 캘린더 위젯",
    "intent": "시간 기반 필터링과 마감일 확인을 시각적으로 지원한다",
    "tokens": {
      "header": {
        "title": {
          "text": "label.normal",
          "typography": "body.md.semibold"
        },
        "nav-arrow": "label.alternative",
        "nav-arrow-hover": "label.normal"
      },
      "tab": {
        "active": {
          "text": "label.normal",
          "background": "fill.strong",
          "radius": "radius.full"
        },
        "inactive": {
          "text": "label.neutral",
          "background": "transparent"
        },
        "typography": "body.sm.medium"
      },
      "day-label": {
        "text": "label.alternative",
        "typography": "caption.md.medium"
      },
      "day": {
        "default": {
          "text": "label.normal",
          "background": "transparent"
        },
        "hover": {
          "background": "fill.normal"
        },
        "today": {
          "text": "primary.normal",
          "background": "transparent",
          "fontWeight": "bold"
        },
        "selected": {
          "text": "static.white",
          "background": "primary.normal"
        },
        "disabled": {
          "text": "label.disable"
        },
        "other-month": {
          "text": "label.assistive"
        },
        "typography": "body.sm.regular"
      }
    },
    "anatomy": {
      "container": {
        "width": 280,
        "padding": "spacing.md",
        "radius": "radius.md",
        "background": "background.elevated",
        "border": {
          "width": "border.thin",
          "color": "line.normal"
        }
      },
      "day-cell": {
        "size": 36,
        "radius": "radius.full",
        "alignment": "center"
      },
      "grid": {
        "columns": 7,
        "gap": "spacing.xxs"
      }
    },
    "constraints": [
      {
        "rule": "selected 스타일은 radius.full + primary.normal 배경",
        "rationale": "원형으로 선택된 날짜를 명확히 구분"
      },
      {
        "rule": "today는 텍스트 색상만으로 구분 (primary.normal) — 배경 없음",
        "rationale": "선택(selected)과 오늘(today)을 시각적으로 분리"
      },
      {
        "rule": "주말(일/토) 요일 라벨에 별도 색상 적용 가능 (status.error for 일)",
        "rationale": "한국 캘린더 관습 — 일요일 빨강, 토요일 파랑"
      }
    ]
  },
  {
    "name": "Chart",
    "description": "데이터 시각화 차트 컴포넌트 (바 차트, 수평 바 차트)",
    "intent": "데이터 추세와 분포를 시각적으로 비교 분석할 수 있게 한다",
    "variants": {
      "bar": {
        "description": "세로 바 차트 — 기간별 추이 (기간별 작업 추이)",
        "tokens": {
          "bar-fill": "primary.normal",
          "bar-hover": "primary.strong",
          "axis-label": {
            "text": "label.alternative",
            "typography": "caption.md.regular"
          },
          "grid-line": "line.normal",
          "legend-dot": "primary.normal",
          "legend-text": {
            "text": "label.neutral",
            "typography": "caption.md.regular"
          }
        }
      },
      "horizontal-bar": {
        "description": "수평 바 차트 — 항목별 비교 (재제작 주요 사유)",
        "tokens": {
          "bar-fill-active": "primary.normal",
          "bar-fill-inactive": "fill.strong",
          "label": {
            "text": "label.normal",
            "typography": "body.sm.regular"
          },
          "value": {
            "text": "label.neutral",
            "typography": "body.sm.regular"
          }
        }
      }
    },
    "anatomy": {
      "container": {
        "background": "background.elevated",
        "border": {
          "width": "border.thin",
          "color": "line.normal"
        },
        "radius": "radius.md",
        "padding": "spacing.lg"
      },
      "header": {
        "title": {
          "typography": "body.md.semibold",
          "text": "label.normal"
        },
        "control": "SegmentedControl",
        "layout": "horizontal",
        "justifyContent": "space-between"
      },
      "chart-area": {
        "marginTop": "spacing.lg"
      },
      "legend": {
        "position": "bottom",
        "marginTop": "spacing.md"
      }
    },
    "constraints": [
      {
        "rule": "차트 색상은 primary.normal 기본 — 다중 데이터 시 accent 컬러 순서 사용",
        "rationale": "브랜드 색상으로 일관성 유지. 다중 시 accent.orange → accent.teal → accent.purple 순"
      },
      {
        "rule": "차트 헤더에 SegmentedControl로 뷰 전환 옵션 제공",
        "rationale": "같은 데이터를 다른 관점으로 볼 수 있게 한다"
      }
    ]
  },
  {
    "name": "DataTable",
    "description": "구조화된 데이터를 행과 열로 표시하는 테이블 컴포넌트",
    "intent": "대량의 구조화된 정보를 스캔 가능하고 정렬/필터 가능한 형태로 제공한다",
    "tokens": {
      "header": {
        "background": "background.normal",
        "text": "label.neutral",
        "typography": "caption.md.medium",
        "border-bottom": {
          "width": "border.thin",
          "color": "line.solid"
        }
      },
      "row": {
        "background": "background.elevated",
        "background-hover": "fill.alternative",
        "background-selected": "status.info.bg",
        "text-primary": "label.normal",
        "text-secondary": "label.neutral",
        "text-tertiary": "label.alternative",
        "typography-primary": "body.sm.regular",
        "typography-secondary": "caption.md.regular",
        "border-bottom": {
          "width": "border.thin",
          "color": "line.normal"
        }
      },
      "sort-icon": {
        "default": "label.assistive",
        "active": "label.normal"
      }
    },
    "anatomy": {
      "header-cell": {
        "padding": {
          "horizontal": "spacing.md",
          "vertical": "spacing.sm"
        },
        "alignment": "left"
      },
      "body-cell": {
        "padding": {
          "horizontal": "spacing.md",
          "vertical": "spacing.md"
        },
        "minHeight": 56
      },
      "checkbox-cell": {
        "width": 48,
        "alignment": "center"
      },
      "action-cell": {
        "width": "auto",
        "alignment": "right"
      }
    },
    "sub-components": {
      "checkbox": {
        "size": 20,
        "radius": "radius.xs",
        "border": {
          "width": "border.medium",
          "color": "line.solid"
        },
        "checked-background": "primary.normal",
        "checked-icon": "static.white"
      },
      "sort-indicator": {
        "icon": "chevron-up-down",
        "size": 14
      },
      "row-action-menu": {
        "trigger": "icon-button (more-vertical)",
        "elevation": "elevation.mid"
      }
    },
    "constraints": [
      {
        "rule": "테이블 컬럼은 최대 8개 — 초과 시 수평 스크롤 또는 컬럼 설정",
        "rationale": "컬럼이 너무 많으면 데이터 스캔이 어렵다"
      },
      {
        "rule": "primary 텍스트(환자명)는 label.normal + body.sm.medium, secondary(병원명)는 label.neutral + caption.md.regular",
        "rationale": "정보 위계를 타이포그래피와 색상으로 동시에 표현"
      },
      {
        "rule": "행 높이 최소 56px — 터치 타겟 및 가독성 확보",
        "rationale": "Fitts's law 준수. 모바일 대응 시 44px 이상"
      }
    ]
  },
  {
    "name": "DetailPanel",
    "description": "항목의 상세 정보를 표시하는 패널 (의뢰서 상세 등)",
    "intent": "선택된 항목의 전체 정보를 구조적으로 제공한다",
    "tokens": {
      "container": {
        "background": "background.elevated",
        "maxWidth": 800,
        "margin": "auto"
      },
      "header": {
        "title": {
          "text": "label.normal",
          "typography": "heading.md.bold"
        },
        "subtitle": {
          "text": "label.neutral",
          "typography": "body.sm.regular"
        },
        "back-button": {
          "icon": "label.normal",
          "size": 24
        },
        "delete-button": {
          "icon": "label.alternative",
          "size": 20
        }
      },
      "section-title": {
        "text": "label.normal",
        "typography": "body.md.bold",
        "marginTop": "spacing.xl",
        "marginBottom": "spacing.md"
      }
    },
    "sub-components": {
      "description-list": {
        "description": "라벨-값 쌍 목록 (담당의사, 작성일 등)",
        "tokens": {
          "label": {
            "text": "label.neutral",
            "typography": "body.sm.regular"
          },
          "value": {
            "text": "label.normal",
            "typography": "body.sm.regular"
          }
        },
        "anatomy": {
          "row": {
            "layout": "horizontal",
            "justifyContent": "space-between",
            "padding": {
              "vertical": "spacing.sm"
            },
            "borderBottom": {
              "width": "border.thin",
              "color": "line.normal"
            }
          }
        }
      },
      "version-link": {
        "description": "변경이력 링크 (v2 14시간 전 확정됨)",
        "tokens": {
          "text": "label.neutral",
          "typography": "body.sm.regular",
          "background": "fill.normal",
          "radius": "radius.full",
          "arrow": "label.alternative"
        }
      }
    },
    "constraints": [
      {
        "rule": "상세 패널 최대 너비 800px — 가독성 최적 라인 길이",
        "rationale": "텍스트 라인이 너무 길면 읽기 어렵다"
      },
      {
        "rule": "description-list의 값은 우측 정렬",
        "rationale": "라벨-값 스캔 패턴 (Z-pattern) 최적화"
      }
    ]
  },
  {
    "name": "FilterChip",
    "description": "데이터 필터링 조건을 선택/해제하는 칩 컴포넌트",
    "intent": "사용자가 현재 적용된 필터를 한눈에 파악하고 조작할 수 있게 한다",
    "variants": {
      "default": {
        "description": "기본 상태 — 필터 미적용",
        "tokens": {
          "background": "background.elevated",
          "text": "label.normal",
          "border": {
            "width": "border.thin",
            "color": "line.solid"
          },
          "icon": "label.alternative"
        }
      },
      "active": {
        "description": "필터 적용 중",
        "tokens": {
          "background": "primary.normal",
          "text": "static.white",
          "border": "border.none",
          "icon": "static.white"
        }
      },
      "with-count": {
        "description": "필터 + 카운트 표시 (예: 미배정 15)",
        "tokens": {
          "background": "fill.normal",
          "text": "label.normal",
          "count-background": "primary.normal",
          "count-text": "static.white"
        }
      }
    },
    "anatomy": {
      "container": {
        "padding": {
          "horizontal": "spacing.sm",
          "vertical": "spacing.xs"
        },
        "radius": "radius.sm",
        "height": 36
      },
      "text": {
        "typography": "body.sm.medium"
      },
      "icon": {
        "size": 16,
        "position": "trailing"
      },
      "count-badge": {
        "padding": {
          "horizontal": "spacing.xxs"
        },
        "radius": "radius.full",
        "typography": "caption.sm.semibold",
        "minWidth": 20
      }
    },
    "constraints": [
      {
        "rule": "필터 칩은 한 줄에 최대 6개 — 초과 시 더보기 또는 스크롤",
        "rationale": "필터가 너무 많으면 인지 부하가 증가한다"
      },
      {
        "rule": "active 칩은 동시에 복수 허용 (멀티 필터)",
        "rationale": "사용자는 여러 조건을 조합해 필터링한다"
      }
    ]
  },
  {
    "name": "HistoryCard",
    "description": "환자의 과거 의뢰 이력을 카드 형태로 표시",
    "intent": "환자의 작업 히스토리를 시간순으로 빠르게 파악할 수 있게 한다",
    "tokens": {
      "container": {
        "background": "background.elevated",
        "border": {
          "width": "border.thin",
          "color": "line.normal"
        },
        "radius": "radius.md"
      },
      "header": {
        "name": {
          "text": "label.normal",
          "typography": "body.md.semibold"
        },
        "clinic": {
          "text": "label.neutral",
          "typography": "caption.md.regular"
        },
        "deadline": {
          "text": "label.alternative",
          "typography": "body.sm.regular"
        }
      },
      "badge-row": {
        "layout": "horizontal",
        "gap": "spacing.xxs"
      },
      "item-list": {
        "container": {
          "background": "fill.alternative",
          "radius": "radius.sm",
          "marginTop": "spacing.sm"
        },
        "item": {
          "title": {
            "text": "label.normal",
            "typography": "body.sm.medium"
          },
          "subtitle": {
            "text": "label.alternative",
            "typography": "caption.md.regular"
          },
          "divider": "line.normal"
        }
      },
      "tooth-number-badge": {
        "background": "fill.strong",
        "text": "label.normal",
        "typography": "caption.md.medium",
        "radius": "radius.xs",
        "padding": {
          "horizontal": "spacing.xs",
          "vertical": 2
        }
      },
      "overdue-badge": {
        "text": "status.error",
        "typography": "caption.md.semibold",
        "background": "status.error.bg",
        "radius": "radius.xs"
      }
    },
    "anatomy": {
      "container": {
        "padding": "spacing.lg",
        "gap": "spacing.xs"
      },
      "header": {
        "layout": "horizontal",
        "justifyContent": "space-between"
      },
      "item-list": {
        "padding": "spacing.md",
        "gap": "spacing.sm"
      },
      "item-row": {
        "layout": "horizontal",
        "justifyContent": "space-between",
        "padding": {
          "vertical": "spacing.xs"
        }
      }
    },
    "constraints": [
      {
        "rule": "overdue-badge는 마감일 초과 시에만 표시",
        "rationale": "빨간 배지 남용 방지"
      },
      {
        "rule": "카드 간 간격은 spacing.md",
        "rationale": "히스토리 카드 간 시각적 분리"
      },
      {
        "rule": "카드 내 item-list는 nested container로 시각적 계층 구분",
        "rationale": "의뢰 항목이 카드 메타 정보와 구분되어야 한다"
      }
    ]
  },
  {
    "name": "IconButton",
    "description": "아이콘만으로 구성된 버튼 (프린트, 삭제, 다운로드, 더보기 등)",
    "intent": "공간 효율적으로 자주 사용하는 액션을 제공한다",
    "variants": {
      "ghost": {
        "description": "배경 없는 아이콘 버튼 — 테이블 행 액션, 더보기",
        "tokens": {
          "default": {
            "icon": "label.alternative",
            "background": "transparent"
          },
          "hover": {
            "icon": "label.normal",
            "background": "fill.normal"
          },
          "pressed": {
            "icon": "label.normal",
            "background": "fill.strong"
          },
          "disabled": {
            "icon": "label.disable",
            "background": "transparent"
          }
        }
      },
      "outlined": {
        "description": "보더 있는 아이콘 버튼 — 다운로드 등 독립 액션",
        "tokens": {
          "default": {
            "icon": "label.normal",
            "background": "background.elevated",
            "border": {
              "width": "border.thin",
              "color": "line.solid"
            }
          },
          "hover": {
            "icon": "label.normal",
            "background": "fill.normal",
            "border": {
              "width": "border.thin",
              "color": "line.solid"
            }
          }
        }
      },
      "danger": {
        "description": "위험 액션 — 삭제",
        "tokens": {
          "default": {
            "icon": "label.alternative",
            "background": "transparent"
          },
          "hover": {
            "icon": "status.error",
            "background": "status.error.bg"
          }
        }
      }
    },
    "sizes": {
      "small": {
        "size": 28,
        "iconSize": 16,
        "radius": "radius.xs"
      },
      "medium": {
        "size": 36,
        "iconSize": 20,
        "radius": "radius.sm"
      },
      "large": {
        "size": 44,
        "iconSize": 24,
        "radius": "radius.sm"
      }
    },
    "sub-components": {
      "download-button": {
        "description": "텍스트 + 아이콘 조합 버튼 (내역 다운로드)",
        "tokens": {
          "icon": "label.normal",
          "text": "label.normal",
          "typography": "body.sm.medium",
          "background": "background.elevated",
          "border": {
            "width": "border.thin",
            "color": "line.solid"
          },
          "radius": "radius.sm",
          "padding": {
            "horizontal": "spacing.md",
            "vertical": "spacing.xs"
          },
          "gap": "spacing.xxs"
        }
      }
    },
    "constraints": [
      {
        "rule": "ghost 아이콘 버튼은 hover 시 반드시 fill.normal 배경 표시",
        "rationale": "클릭 가능한 영역을 시각적으로 전달해야 한다"
      },
      {
        "rule": "danger 버튼은 hover 시에만 빨간색으로 변경 — 기본 상태는 neutral",
        "rationale": "기본 상태에서 빨간색이면 시각적 노이즈가 된다"
      },
      {
        "rule": "tooltip 필수 — 아이콘만으로는 의미가 불명확할 수 있다",
        "rationale": "접근성 및 사용성 확보"
      }
    ]
  },
  {
    "name": "KpiCard",
    "description": "핵심 성과 지표(KPI)를 수치 + 상태 알림과 함께 표시하는 카드",
    "intent": "운영 핵심 수치와 이상 상태를 즉각 인지할 수 있게 한다",
    "tokens": {
      "container": {
        "background": "background.elevated",
        "border": {
          "width": "border.thin",
          "color": "line.normal"
        },
        "radius": "radius.md"
      },
      "label": {
        "text": "label.neutral",
        "typography": "caption.md.regular"
      },
      "value": {
        "text": "label.normal",
        "typography": "heading.xl.bold"
      },
      "sub-info": {
        "text": "label.alternative",
        "typography": "caption.md.regular"
      },
      "alert-badge": {
        "warning": {
          "text": "status.error",
          "background": "status.error.bg",
          "typography": "caption.md.semibold"
        },
        "caution": {
          "text": "status.error",
          "background": "status.error.bg",
          "typography": "caption.md.semibold"
        }
      }
    },
    "anatomy": {
      "container": {
        "layout": "horizontal",
        "divider": "line.normal"
      },
      "item": {
        "padding": {
          "horizontal": "spacing.lg",
          "vertical": "spacing.md"
        },
        "layout": "vertical",
        "gap": "spacing.xxs"
      },
      "value-row": {
        "layout": "horizontal",
        "gap": "spacing.xs",
        "alignment": "baseline"
      }
    },
    "constraints": [
      {
        "rule": "alert-badge는 임계값 초과 시에만 표시",
        "rationale": "항상 표시하면 경고 피로. 주의/주의 필요 등 단계적 심각도"
      },
      {
        "rule": "KPI 항목은 최대 4개 — 한 줄에 비교 가능한 범위",
        "rationale": "핵심 지표만 노출하여 의사결정 집중도를 높인다"
      }
    ]
  },
  {
    "name": "Pagination",
    "description": "다중 페이지 데이터의 페이지 이동 컴포넌트",
    "intent": "대량 데이터를 페이지 단위로 탐색할 수 있게 한다",
    "tokens": {
      "page": {
        "default": {
          "text": "label.neutral",
          "background": "transparent"
        },
        "hover": {
          "text": "label.normal",
          "background": "fill.normal"
        },
        "active": {
          "text": "primary.normal",
          "background": "primary.normal",
          "textOverride": "static.white"
        },
        "typography": "body.sm.medium"
      },
      "nav-arrow": {
        "default": "label.alternative",
        "hover": "label.normal",
        "disabled": "label.disable"
      }
    },
    "anatomy": {
      "container": {
        "layout": "horizontal",
        "gap": "spacing.xxs",
        "alignment": "center",
        "padding": {
          "vertical": "spacing.md"
        }
      },
      "page-button": {
        "size": 36,
        "radius": "radius.sm",
        "alignment": "center"
      },
      "nav-button": {
        "size": 36,
        "icon-size": 16
      }
    },
    "constraints": [
      {
        "rule": "표시 페이지 수는 최대 7개 — 초과 시 말줄임(...) 사용",
        "rationale": "페이지 번호가 너무 많으면 탐색이 비효율적이다"
      },
      {
        "rule": "active 페이지는 primary.normal 배경 + static.white 텍스트",
        "rationale": "현재 페이지를 명확히 식별"
      }
    ]
  },
  {
    "name": "SearchBar",
    "description": "키워드 기반 검색 입력 필드",
    "intent": "사용자가 원하는 데이터를 빠르게 찾을 수 있게 한다",
    "variants": {
      "global": {
        "description": "상단 글로벌 검색 — 전체 데이터 대상",
        "tokens": {
          "background": "fill.normal",
          "text": "label.normal",
          "placeholder": "label.assistive",
          "icon": "label.alternative",
          "border": "border.none",
          "radius": "radius.sm"
        }
      },
      "inline": {
        "description": "테이블/섹션 내 인라인 검색",
        "tokens": {
          "background": "background.elevated",
          "text": "label.normal",
          "placeholder": "label.assistive",
          "icon": "label.alternative",
          "border": {
            "width": "border.thin",
            "color": "line.solid"
          },
          "radius": "radius.sm"
        }
      }
    },
    "states": {
      "default": {
        "border-color": "line.solid"
      },
      "focus": {
        "border-color": "primary.normal",
        "border-width": "border.medium",
        "outline": "none"
      },
      "filled": {
        "text": "label.normal",
        "clear-icon": "label.alternative"
      }
    },
    "anatomy": {
      "container": {
        "height": 44,
        "padding": {
          "horizontal": "spacing.md"
        },
        "gap": "spacing.xs"
      },
      "icon": {
        "size": 20,
        "position": "leading"
      },
      "input": {
        "typography": "body.sm.regular"
      },
      "clear-button": {
        "size": 20,
        "position": "trailing",
        "visibility": "filled 상태에서만 표시"
      }
    },
    "constraints": [
      {
        "rule": "global 검색은 페이지당 1개만",
        "rationale": "검색 진입점이 여러 개면 사용자가 혼란스럽다"
      },
      {
        "rule": "placeholder는 label.assistive — 힌트 텍스트는 구체적이어야 한다 (예: '환자 또는 치과 검색')",
        "rationale": "빈 검색 필드에 맥락을 제공해야 검색 범위를 알 수 있다"
      },
      {
        "rule": "focus 시 border-color를 primary.normal로 변경 — border.medium 두께",
        "rationale": "현재 포커스된 입력 필드를 시각적으로 명확히 표시"
      }
    ]
  },
  {
    "name": "SegmentedControl",
    "description": "2-3개의 상호 배타적 옵션을 토글하는 컨트롤",
    "intent": "같은 데이터의 표현 방식이나 필터 모드를 전환한다 (일/주/월, 바/도넛 등)",
    "tokens": {
      "container": {
        "background": "fill.normal",
        "radius": "radius.sm",
        "border": "border.none"
      },
      "segment": {
        "default": {
          "text": "label.neutral",
          "background": "transparent"
        },
        "hover": {
          "text": "label.normal"
        },
        "active": {
          "text": "label.normal",
          "background": "background.elevated",
          "shadow": "elevation.low"
        }
      }
    },
    "anatomy": {
      "container": {
        "padding": 2,
        "height": 36
      },
      "segment": {
        "padding": {
          "horizontal": "spacing.sm"
        },
        "radius": "radius.xs",
        "typography": "body.sm.medium",
        "minWidth": 40
      }
    },
    "constraints": [
      {
        "rule": "옵션은 2-4개 — 5개 이상이면 Tab 또는 Dropdown 사용",
        "rationale": "좁은 공간에서 많은 옵션은 가독성을 해친다"
      },
      {
        "rule": "active 세그먼트는 elevation.low로 시각적 떠오름",
        "rationale": "선택된 옵션이 물리적으로 위에 있는 듯한 인상"
      }
    ]
  },
  {
    "name": "SidebarNav",
    "description": "앱의 주요 네비게이션을 아이콘 기반으로 제공하는 사이드바",
    "intent": "앱의 핵심 섹션에 항상 접근 가능한 고정 네비게이션을 제공한다",
    "tokens": {
      "container": {
        "background": "background.normal",
        "border-right": {
          "width": "border.thin",
          "color": "line.normal"
        },
        "width": 60
      },
      "item": {
        "default": {
          "icon": "label.alternative",
          "background": "transparent"
        },
        "hover": {
          "icon": "label.neutral",
          "background": "fill.normal"
        },
        "active": {
          "icon": "primary.normal",
          "background": "fill.strong"
        }
      }
    },
    "anatomy": {
      "container": {
        "padding": {
          "vertical": "spacing.sm"
        },
        "gap": "spacing.xxs",
        "layout": "vertical",
        "position": "fixed left"
      },
      "nav-item": {
        "size": 44,
        "radius": "radius.sm",
        "icon-size": 22,
        "alignment": "center"
      },
      "logo": {
        "position": "top",
        "marginBottom": "spacing.md"
      },
      "settings": {
        "position": "bottom",
        "marginTop": "auto"
      }
    },
    "constraints": [
      {
        "rule": "active 아이템은 동시에 1개만",
        "rationale": "현재 위치를 명확히 표시해야 한다"
      },
      {
        "rule": "네비게이션 아이템은 최대 6개 — 초과 시 그룹핑 또는 더보기",
        "rationale": "아이콘만으로 구분할 수 있는 항목 수의 인지적 한계"
      },
      {
        "rule": "collapsed 상태에서 hover 시 tooltip으로 라벨 표시",
        "rationale": "아이콘만으로는 의미 전달이 불완전할 수 있다"
      }
    ]
  },
  {
    "name": "StatCard",
    "description": "핵심 지표 수치를 요약 표시하는 카드 컴포넌트",
    "intent": "업무 현황의 핵심 수치를 한눈에 파악하게 한다",
    "variants": {
      "default": {
        "description": "기본 지표 — 비선택 상태",
        "tokens": {
          "background": "transparent",
          "label": "label.neutral",
          "value": "label.normal",
          "label-typography": "caption.md.regular",
          "value-typography": "heading.sm.bold"
        }
      },
      "active": {
        "description": "선택/필터링된 지표",
        "tokens": {
          "background": "background.elevated",
          "label": "label.neutral",
          "value": "label.normal",
          "border": {
            "width": "border.thin",
            "color": "line.solid"
          },
          "radius": "radius.md"
        }
      }
    },
    "anatomy": {
      "container": {
        "layout": "horizontal",
        "gap": "spacing.none",
        "divider": "line.normal"
      },
      "item": {
        "padding": {
          "horizontal": "spacing.lg",
          "vertical": "spacing.md"
        },
        "minWidth": 100,
        "layout": "vertical",
        "gap": "spacing.xxs"
      }
    },
    "constraints": [
      {
        "rule": "지표는 최대 5-6개 — 한 줄에 들어가는 범위",
        "rationale": "한눈에 비교할 수 있는 수치의 한계"
      },
      {
        "rule": "active 상태는 동시에 1개 (해당 지표로 테이블 필터링)",
        "rationale": "현재 보고 있는 데이터 범위를 명확히 표시"
      }
    ]
  },
  {
    "name": "Tab",
    "description": "콘텐츠 영역을 전환하는 탭 컴포넌트",
    "intent": "같은 맥락 내에서 다른 뷰를 탐색할 수 있게 한다",
    "variants": {
      "underline": {
        "description": "하단 언더라인 스타일 — 페이지 레벨 탭 (오늘/이번주/이번달/지난달)",
        "tokens": {
          "default": {
            "text": "label.neutral",
            "background": "transparent",
            "indicator": "none"
          },
          "hover": {
            "text": "label.normal",
            "background": "transparent"
          },
          "active": {
            "text": "label.normal",
            "indicator": "primary.normal",
            "indicatorHeight": 2
          }
        },
        "typography": "body.sm.semibold"
      },
      "pill": {
        "description": "필 스타일 — 섹션 내 서브 탭 (보철물별/작업자별/치과별)",
        "tokens": {
          "default": {
            "text": "label.neutral",
            "background": "transparent"
          },
          "hover": {
            "text": "label.normal",
            "background": "fill.normal"
          },
          "active": {
            "text": "label.normal",
            "background": "background.elevated",
            "border": {
              "width": "border.thin",
              "color": "line.solid"
            }
          }
        },
        "typography": "body.sm.medium"
      },
      "content": {
        "description": "콘텐츠 탭 — 상세 패널 내 (의뢰서/환자 히스토리)",
        "tokens": {
          "default": {
            "text": "label.neutral",
            "background": "transparent"
          },
          "active": {
            "text": "label.normal",
            "background": "transparent",
            "indicator": "primary.normal",
            "indicatorHeight": 2
          }
        },
        "typography": "body.md.medium"
      }
    },
    "anatomy": {
      "container": {
        "layout": "horizontal",
        "gap": "spacing.xxs",
        "borderBottom": {
          "width": "border.thin",
          "color": "line.normal"
        }
      },
      "tab-item": {
        "padding": {
          "horizontal": "spacing.md",
          "vertical": "spacing.sm"
        },
        "cursor": "pointer"
      },
      "indicator": {
        "position": "bottom",
        "width": "match-text",
        "transition": "200ms ease"
      }
    },
    "constraints": [
      {
        "rule": "active 탭은 동시에 1개만",
        "rationale": "현재 보고 있는 뷰를 명확히 표시"
      },
      {
        "rule": "탭 개수는 최대 5개 — 초과 시 스크롤 탭 또는 드롭다운",
        "rationale": "탭이 너무 많으면 한눈에 파악하기 어렵다"
      }
    ]
  }
];
const RAW_COLORS = {
  "gray": {
    "1": "#FCFCFD",
    "2": "#F9FAFB",
    "3": "#F2F4F6",
    "4": "#E5E8EB",
    "5": "#D1D6DB",
    "6": "#C1C8D1",
    "7": "#B0B8C1",
    "8": "#8B95A1",
    "9": "#6B7684",
    "10": "#4E5968",
    "11": "#333D4B",
    "12": "#191F28"
  },
  "blue": {
    "1": "#FAFDFF",
    "2": "#F5F9FF",
    "3": "#F0F8FF",
    "4": "#E0F0FF",
    "5": "#C7E1FF",
    "6": "#9FC9F9",
    "7": "#5CB8FF",
    "8": "#0090FF",
    "9": "#0086F0",
    "10": "#0061AD",
    "11": "#00488A",
    "12": "#003463"
  },
  "orange": {
    "1": "#FFFAFA",
    "2": "#FFF5F5",
    "3": "#FEF0E4",
    "4": "#FDE5D2",
    "5": "#FDCEAA",
    "6": "#FDB581",
    "7": "#FC8B31",
    "8": "#FF6914",
    "9": "#E14D05",
    "10": "#9E3808",
    "11": "#6B2B05",
    "12": "#491D03"
  },
  "red": {
    "1": "#FFFAFA",
    "2": "#FFF6F5",
    "3": "#FFF1F0",
    "4": "#FFE4E0",
    "5": "#FFCDC7",
    "6": "#FEA49B",
    "7": "#FF7A7D",
    "8": "#FF474B",
    "9": "#E42738",
    "10": "#AA242E",
    "11": "#8A0011",
    "12": "#6A0E11"
  },
  "green": {
    "1": "#FAFFFD",
    "2": "#F5FFFA",
    "3": "#E7F8F0",
    "4": "#D2F3E2",
    "5": "#A4E7C8",
    "6": "#68D4A6",
    "7": "#48CB93",
    "8": "#1DB985",
    "9": "#039669",
    "10": "#086644",
    "11": "#09482E",
    "12": "#073623"
  },
  "yellow": {
    "1": "#FFFEFA",
    "2": "#FEF9EB",
    "3": "#FEF3D0",
    "4": "#FFEDBC",
    "5": "#FFE39A",
    "6": "#FFCE6B",
    "7": "#FFBD38",
    "8": "#FFAA00",
    "9": "#E09600",
    "10": "#8F5F00",
    "11": "#583910",
    "12": "#342209"
  },
  "sky": {
    "1": "#FAFDFF",
    "2": "#F5FCFF",
    "3": "#F0FAFF",
    "4": "#E0F6FF",
    "5": "#C7EEFF",
    "6": "#9FE4F9",
    "7": "#5CD6FF",
    "8": "#00C8FF",
    "9": "#00B8F0",
    "10": "#008EAD",
    "11": "#00708A",
    "12": "#005163"
  },
  "teal": {
    "1": "#F9FEFD",
    "2": "#F7FDFD",
    "3": "#E8F7F6",
    "4": "#D4F2F0",
    "5": "#A2E6E1",
    "6": "#56D2C8",
    "7": "#35BBB8",
    "8": "#19A4A1",
    "9": "#02868D",
    "10": "#086166",
    "11": "#094548",
    "12": "#073436"
  },
  "pink": {
    "1": "#FFFAFC",
    "2": "#FFF5F9",
    "3": "#FFEFF6",
    "4": "#FEE2EF",
    "5": "#FDCAE1",
    "6": "#FAA0C8",
    "7": "#F863A6",
    "8": "#E94E94",
    "9": "#C9266F",
    "10": "#AA2460",
    "11": "#791944",
    "12": "#4F1730"
  },
  "purple": {
    "1": "#FCFBFE",
    "2": "#F7F6FC",
    "3": "#F3F0FB",
    "4": "#E9E3F9",
    "5": "#D6CCF5",
    "6": "#BAA8F0",
    "7": "#8D72E6",
    "8": "#7C60D7",
    "9": "#6447C2",
    "10": "#4F33AC",
    "11": "#39237B",
    "12": "#25174F"
  },
  "violet": {
    "1": "#FDFBFE",
    "2": "#FAF6FC",
    "3": "#F9F0FB",
    "4": "#F4E3F9",
    "5": "#EACCF5",
    "6": "#DDA5EF",
    "7": "#C972E6",
    "8": "#BB60D7",
    "9": "#9C3EBB",
    "10": "#8133AC",
    "11": "#5C237B",
    "12": "#3B174F"
  }
};
const SEMANTIC_COLORS = {
  "primary": {
    "tokens": [
      {
        "name": "primary.normal",
        "value": { "base": "#0090FF", "opacity": 1 },
        "role": "primary.normal",
        "rationale": "기본 브랜드 색상. CTA 버튼, 활성 상태 표시에 사용",
        "constraints": {
          "contrast_ratio": "≥4.5:1 vs white",
          "usage": "화면당 주요 CTA 최대 1개"
        },
        "palette_source": "blue-8"
      },
      {
        "name": "primary.strong",
        "value": { "base": "#0086F0", "opacity": 1 },
        "role": "primary.strong",
        "rationale": "호버/강조 상태. primary.normal보다 한 단계 진한 톤으로 상호작용 피드백 제공",
        "constraints": {
          "contrast_ratio": "≥4.5:1 vs white",
          "usage": "primary.normal의 hover 상태에서만 사용"
        },
        "palette_source": "blue-9"
      },
      {
        "name": "primary.heavy",
        "value": { "base": "#0061AD", "opacity": 1 },
        "role": "primary.heavy",
        "rationale": "프레스/최대 강조. 클릭 중 또는 최대 시각적 강조가 필요한 경우",
        "constraints": {
          "contrast_ratio": "≥4.5:1 vs white",
          "usage": "primary.normal의 pressed 상태에서만 사용"
        },
        "palette_source": "blue-10"
      }
    ]
  },
  "label": {
    "tokens": [
      {
        "name": "label.strong",
        "value": { "base": "#191F28", "opacity": 1 },
        "role": "label.strong",
        "rationale": "최대 강조 텍스트. 페이지 제목, 핵심 수치 등 시각적 무게가 가장 필요한 곳",
        "constraints": {
          "contrast_ratio": "15.5:1 vs background.normal (AAA)",
          "usage": "제목, 핵심 강조 텍스트. bold와 함께 사용 권장"
        },
        "palette_source": "gray-12"
      },
      {
        "name": "label.normal",
        "value": { "base": "#333D4B", "opacity": 1 },
        "role": "label.normal",
        "rationale": "기본 본문 텍스트. 충분히 어두우면서도 순수 검정보다 부드러운 톤",
        "constraints": {
          "contrast_ratio": "11:1 vs background.normal (AAA)",
          "usage": "기본 텍스트 색상"
        },
        "palette_source": "gray-11"
      },
      {
        "name": "label.neutral",
        "value": { "base": "#6B7684", "opacity": 1 },
        "role": "label.neutral",
        "rationale": "보조 텍스트. 본문 대비 시각적 위계를 한 단계 낮춤",
        "constraints": {
          "contrast_ratio": "4.8:1 vs background.normal (AA)",
          "usage": "부가 설명, 메타 정보, 캡션"
        },
        "palette_source": "gray-9"
      },
      {
        "name": "label.alternative",
        "value": { "base": "#8B95A1", "opacity": 1 },
        "role": "label.alternative",
        "rationale": "3차 텍스트. 낮은 중요도의 보조 정보",
        "constraints": {
          "contrast_ratio": "3.5:1 vs background.normal",
          "usage": "타임스탬프, 카운트 등 부차적 정보"
        },
        "palette_source": "gray-8"
      },
      {
        "name": "label.assistive",
        "value": { "base": "#B0B8C1", "opacity": 1 },
        "role": "label.assistive",
        "rationale": "힌트/플레이스홀더. 입력 전 안내 텍스트",
        "constraints": {
          "usage": "placeholder, 힌트 텍스트에만 사용",
          "forbidden_when": ["필수 정보 표시"]
        },
        "palette_source": "gray-7"
      },
      {
        "name": "label.disable",
        "value": { "base": "#D1D6DB", "opacity": 1 },
        "role": "label.disable",
        "rationale": "비활성 텍스트. 사용 불가 상태를 시각적으로 전달",
        "constraints": {
          "usage": "disabled 상태의 텍스트에만 사용",
          "forbidden_when": ["클릭 가능한 요소"]
        },
        "palette_source": "gray-5"
      }
    ]
  },
  "background": {
    "tokens": [
      {
        "name": "background.normal",
        "value": { "base": "#FCFCFD", "opacity": 1 },
        "role": "background.normal",
        "rationale": "기본 페이지 배경. 가장 밝은 gray 톤으로 순수 흰색보다 부드러운 인상",
        "constraints": {
          "usage": "페이지/화면 기본 배경"
        },
        "palette_source": "gray-1"
      },
      {
        "name": "background.elevated",
        "value": { "base": "#FFFFFF", "opacity": 1 },
        "role": "background.elevated",
        "rationale": "카드/모달/시트 배경. background.normal 위에 떠 있는 표면을 표현",
        "constraints": {
          "usage": "카드, 모달, 바텀시트 등 elevated surface"
        },
        "palette_source": "white"
      },
      {
        "name": "background.transparent",
        "value": { "base": "#FFFFFF", "opacity": 0 },
        "role": "background.transparent",
        "rationale": "투명 배경. 배경이 필요 없는 오버레이 콘텐츠",
        "constraints": {
          "usage": "투명 배경이 필요한 경우에만"
        },
        "palette_source": "transparent"
      }
    ]
  },
  "interaction": {
    "description": "상호작용 오버레이. 어떤 색상 표면 위에든 올려서 hover/pressed/disabled 상태를 표현한다.",
    "tokens": [
      {
        "name": "interaction.hover",
        "value": { "base": "#191F28", "opacity": 0.04 },
        "role": "interaction.hover",
        "rationale": "밝은 표면 hover. 어떤 색상 위에든 살짝 어둡게 만들어 hover 피드백 제공",
        "constraints": {
          "usage": "밝은 표면(배경, 카드, 칩, 컬러 버튼 등)의 hover 오버레이",
          "apply_as": "overlay"
        },
        "palette_source": "gray-12"
      },
      {
        "name": "interaction.pressed",
        "value": { "base": "#191F28", "opacity": 0.08 },
        "role": "interaction.pressed",
        "rationale": "밝은 표면 pressed. hover보다 강한 어둡기로 클릭/탭 피드백 제공",
        "constraints": {
          "usage": "밝은 표면의 pressed/active 오버레이",
          "apply_as": "overlay"
        },
        "palette_source": "gray-12"
      },
      {
        "name": "interaction.hover-inverse",
        "value": { "base": "#FFFFFF", "opacity": 0.08 },
        "role": "interaction.hover-inverse",
        "rationale": "어두운 표면 hover. 어두운 배경/버튼 위에서 살짝 밝게 만들어 피드백 제공",
        "constraints": {
          "usage": "어두운 표면(inverse 배경, 다크 버튼 등)의 hover 오버레이",
          "apply_as": "overlay"
        },
        "palette_source": "static-white"
      },
      {
        "name": "interaction.pressed-inverse",
        "value": { "base": "#FFFFFF", "opacity": 0.12 },
        "role": "interaction.pressed-inverse",
        "rationale": "어두운 표면 pressed. hover-inverse보다 강한 밝기로 클릭 피드백 제공",
        "constraints": {
          "usage": "어두운 표면의 pressed/active 오버레이",
          "apply_as": "overlay"
        },
        "palette_source": "static-white"
      },
      {
        "name": "interaction.disabled",
        "value": { "base": "#FFFFFF", "opacity": 0.6 },
        "role": "interaction.disabled",
        "rationale": "비활성 오버레이. 어떤 색상이든 위에 올려 wash-out 시켜 사용 불가 표현",
        "constraints": {
          "usage": "disabled 상태의 모든 컬러 요소 위에 오버레이",
          "apply_as": "overlay",
          "forbidden_when": ["클릭 가능한 요소"]
        },
        "palette_source": "static-white"
      },
      {
        "name": "interaction.inactive",
        "value": { "base": "#4E5968", "opacity": 0.08 },
        "role": "interaction.inactive",
        "rationale": "비활성 배경. 토글 off, 선택되지 않은 탭 등의 배경색",
        "constraints": {
          "usage": "상호작용 가능하지만 현재 비활성인 요소의 배경"
        },
        "palette_source": "gray-10"
      }
    ]
  },
  "line": {
    "tokens": [
      {
        "name": "line.normal",
        "value": { "base": "#191F28", "opacity": 0.08 },
        "role": "line.normal",
        "rationale": "기본 구분선. 반투명으로 어떤 배경 위에서도 자연스러운 구분",
        "constraints": {
          "usage": "리스트 구분선, 섹션 구분"
        },
        "palette_source": "gray-12"
      },
      {
        "name": "line.solid",
        "value": { "base": "#E5E8EB", "opacity": 1 },
        "role": "line.solid",
        "rationale": "실선 보더. 불투명한 명확한 경계가 필요할 때",
        "constraints": {
          "usage": "입력 필드 보더, 카드 외곽선"
        },
        "palette_source": "gray-4"
      }
    ]
  },
  "fill": {
    "tokens": [
      {
        "name": "fill.normal",
        "value": { "base": "#4E5968", "opacity": 0.06 },
        "role": "fill.normal",
        "rationale": "기본 채우기. 배경 위에 미세한 영역 구분 (칩, 태그 배경 등)",
        "constraints": {
          "min_opacity": 0.04,
          "max_opacity": 0.10
        },
        "palette_source": "gray-10"
      },
      {
        "name": "fill.strong",
        "value": { "base": "#4E5968", "opacity": 0.1 },
        "role": "fill.strong",
        "rationale": "강한 채우기. fill.normal보다 명확한 영역 구분이 필요할 때",
        "constraints": {
          "min_opacity": 0.08,
          "max_opacity": 0.14
        },
        "palette_source": "gray-10"
      },
      {
        "name": "fill.alternative",
        "value": { "base": "#4E5968", "opacity": 0.04 },
        "role": "fill.alternative",
        "rationale": "대안 채우기. 가장 미세한 영역 구분. 넓은 면적에 적합",
        "constraints": {
          "min_opacity": 0.02,
          "max_opacity": 0.06
        },
        "palette_source": "gray-10"
      }
    ]
  },
  "status": {
    "tokens": [
      {
        "name": "status.error",
        "value": { "base": "#FF474B", "opacity": 1 },
        "role": "status.error",
        "rationale": "에러 상태 표시. 텍스트, 아이콘, 보더에 사용",
        "constraints": {
          "contrast_ratio": "≥4.5:1 vs white",
          "usage": "에러 메시지, 유효성 검사 실패",
          "pairing": "status.error.bg와 함께 사용 권장"
        },
        "palette_source": "red-8"
      },
      {
        "name": "status.error.bg",
        "value": { "base": "#FFF1F0", "opacity": 1 },
        "role": "status.error.bg",
        "rationale": "에러 배경. status.error 텍스트의 배경으로 사용",
        "constraints": {
          "usage": "에러 배너/토스트 배경"
        },
        "palette_source": "red-3"
      },
      {
        "name": "status.success",
        "value": { "base": "#039669", "opacity": 1 },
        "role": "status.success",
        "rationale": "성공 상태 표시",
        "constraints": {
          "contrast_ratio": "≥4.5:1 vs white",
          "pairing": "status.success.bg와 함께 사용 권장"
        },
        "palette_source": "green-9"
      },
      {
        "name": "status.success.bg",
        "value": { "base": "#E7F8F0", "opacity": 1 },
        "role": "status.success.bg",
        "rationale": "성공 배경",
        "constraints": {
          "usage": "성공 배너/토스트 배경"
        },
        "palette_source": "green-3"
      },
      {
        "name": "status.warning",
        "value": { "base": "#FFAA00", "opacity": 1 },
        "role": "status.warning",
        "rationale": "경고 상태 표시",
        "constraints": {
          "contrast_ratio": "≥3:1 vs white (large text)",
          "pairing": "status.warning.bg와 함께 사용 권장"
        },
        "palette_source": "yellow-8"
      },
      {
        "name": "status.warning.bg",
        "value": { "base": "#FEF3D0", "opacity": 1 },
        "role": "status.warning.bg",
        "rationale": "경고 배경",
        "constraints": {
          "usage": "경고 배너/토스트 배경"
        },
        "palette_source": "yellow-3"
      },
      {
        "name": "status.info",
        "value": { "base": "#0090FF", "opacity": 1 },
        "role": "status.info",
        "rationale": "정보 상태 표시",
        "constraints": {
          "contrast_ratio": "≥4.5:1 vs white",
          "pairing": "status.info.bg와 함께 사용 권장"
        },
        "palette_source": "blue-8"
      },
      {
        "name": "status.info.bg",
        "value": { "base": "#F0F8FF", "opacity": 1 },
        "role": "status.info.bg",
        "rationale": "정보 배경",
        "constraints": {
          "usage": "정보 배너/토스트 배경"
        },
        "palette_source": "blue-3"
      }
    ]
  },
  "static": {
    "tokens": [
      {
        "name": "static.white",
        "value": { "base": "#FFFFFF", "opacity": 1 },
        "role": "static.white",
        "rationale": "항상 흰색. 다크모드에서도 변하지 않는 고정 색상",
        "constraints": {
          "usage": "primary 버튼 위 텍스트, 고정 흰색이 필요한 곳"
        },
        "palette_source": "white"
      },
      {
        "name": "static.black",
        "value": { "base": "#191F28", "opacity": 1 },
        "role": "static.black",
        "rationale": "항상 검정. 다크모드에서도 변하지 않는 고정 색상",
        "constraints": {
          "usage": "고정 검정이 필요한 곳"
        },
        "palette_source": "gray-12"
      }
    ]
  },
  "accent": {
    "tokens": [
      {
        "name": "accent.orange",
        "value": { "base": "#FF6914", "opacity": 1 },
        "role": "accent.orange",
        "rationale": "오렌지 강조. 배지, 알림, 새로운 항목 표시",
        "constraints": {
          "usage": "보조 강조 색상. primary와 동시 사용 시 시각적 혼란 주의"
        },
        "palette_source": "orange-8"
      },
      {
        "name": "accent.purple",
        "value": { "base": "#7C60D7", "opacity": 1 },
        "role": "accent.purple",
        "rationale": "퍼플 강조. 프리미엄, 특별 기능 표시",
        "constraints": {
          "usage": "보조 강조 색상",
          "pairing": "accent.purple.bg와 함께 사용 권장"
        },
        "palette_source": "purple-8"
      },
      {
        "name": "accent.purple.bg",
        "value": { "base": "#F9F0FB", "opacity": 1 },
        "role": "accent.purple.bg",
        "rationale": "퍼플 배경. accent.purple 텍스트의 배경으로 사용. 발송/이동 상태 표시",
        "constraints": {
          "usage": "퍼플 계열 배지/배너 배경"
        },
        "palette_source": "violet-3"
      },
      {
        "name": "accent.purple.text",
        "value": { "base": "#9C3EBB", "opacity": 1 },
        "role": "accent.purple.text",
        "rationale": "퍼플 배경 위 텍스트. accent.purple.bg와 함께 사용",
        "constraints": {
          "contrast_ratio": "≥4.5:1 vs accent.purple.bg",
          "usage": "퍼플 계열 배지/배너 텍스트"
        },
        "palette_source": "violet-9"
      },
      {
        "name": "accent.teal",
        "value": { "base": "#19A4A1", "opacity": 1 },
        "role": "accent.teal",
        "rationale": "틸 강조. 카테고리 구분, 보조 정보 그룹핑",
        "constraints": {
          "usage": "보조 강조 색상"
        },
        "palette_source": "teal-8"
      }
    ]
  },
  "inverse": {
    "tokens": [
      {
        "name": "inverse.label",
        "value": { "base": "#FCFCFD", "opacity": 1 },
        "role": "inverse.label",
        "rationale": "반전 텍스트. 어두운 배경 위의 밝은 텍스트",
        "constraints": {
          "contrast_ratio": "≥4.5:1 vs inverse.background",
          "usage": "inverse.background 위에서만 사용"
        },
        "palette_source": "gray-1"
      },
      {
        "name": "inverse.background",
        "value": { "base": "#191F28", "opacity": 1 },
        "role": "inverse.background",
        "rationale": "반전 배경. 툴팁, 스낵바 등 어두운 배경",
        "constraints": {
          "usage": "툴팁, 스낵바, 토스트 배경"
        },
        "palette_source": "gray-12"
      },
      {
        "name": "inverse.primary",
        "value": { "base": "#9FC9F9", "opacity": 1 },
        "role": "inverse.primary",
        "rationale": "반전 주요 색상. 어두운 배경 위에서 primary 역할",
        "constraints": {
          "contrast_ratio": "≥4.5:1 vs inverse.background",
          "usage": "inverse.background 위의 링크, 액션"
        },
        "palette_source": "blue-6"
      }
    ]
  },
  "material": {
    "tokens": [
      {
        "name": "material.thin",
        "value": { "base": "#FFFFFF", "opacity": 0.5 },
        "role": "material.thin",
        "rationale": "얇은 글래스모피즘. 뒤 콘텐츠가 많이 비치는 반투명 표면",
        "constraints": {
          "usage": "backdrop-blur와 반드시 함께 사용",
          "blur": "8px 이상"
        },
        "palette_source": "white"
      },
      {
        "name": "material.regular",
        "value": { "base": "#FFFFFF", "opacity": 0.7 },
        "role": "material.regular",
        "rationale": "일반 글래스모피즘. 적당한 투과와 가독성 균형",
        "constraints": {
          "usage": "backdrop-blur와 반드시 함께 사용",
          "blur": "12px 이상"
        },
        "palette_source": "white"
      },
      {
        "name": "material.thick",
        "value": { "base": "#FFFFFF", "opacity": 0.85 },
        "role": "material.thick",
        "rationale": "두꺼운 글래스모피즘. 가독성 우선, 약간의 투과",
        "constraints": {
          "usage": "backdrop-blur와 반드시 함께 사용",
          "blur": "16px 이상"
        },
        "palette_source": "white"
      }
    ]
  }
};
const RAW_TYPOGRAPHY = {
  "fontFamily": "Pretendard",
  "weights": {
    "light": 300,
    "regular": 400,
    "medium": 500,
    "semibold": 600,
    "bold": 700
  },
  "scales": {
    "typography-1": {
      "fontSize": 30,
      "lineHeight": 40,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-1": {
      "fontSize": 29,
      "lineHeight": 38,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-2": {
      "fontSize": 28,
      "lineHeight": 37,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-3": {
      "fontSize": 27,
      "lineHeight": 36,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "typography-2": {
      "fontSize": 26,
      "lineHeight": 35,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-4": {
      "fontSize": 25,
      "lineHeight": 34,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-5": {
      "fontSize": 24,
      "lineHeight": 33,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-6": {
      "fontSize": 23,
      "lineHeight": 32,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "typography-3": {
      "fontSize": 22,
      "lineHeight": 31,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-7": {
      "fontSize": 21,
      "lineHeight": 30,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "typography-4": {
      "fontSize": 20,
      "lineHeight": 29,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-8": {
      "fontSize": 19,
      "lineHeight": 28,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-9": {
      "fontSize": 18,
      "lineHeight": 27,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "typography-5": {
      "fontSize": 17,
      "lineHeight": 25.5,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-10": {
      "fontSize": 16,
      "lineHeight": 24,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "typography-6": {
      "fontSize": 15,
      "lineHeight": 22.5,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-11": {
      "fontSize": 14,
      "lineHeight": 21,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "typography-7": {
      "fontSize": 13,
      "lineHeight": 19.5,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-12": {
      "fontSize": 12,
      "lineHeight": 18,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    },
    "sub-typography-13": {
      "fontSize": 11,
      "lineHeight": 16.5,
      "variants": {
        "light": { "fontWeight": 300 },
        "regular": { "fontWeight": 400 },
        "medium": { "fontWeight": 500 },
        "semibold": { "fontWeight": 600 },
        "bold": { "fontWeight": 700 }
      }
    }
  }
};
const SEMANTIC_TYPOGRAPHY = {
  "fontFamily": "Pretendard",
  "roles": {
    "heading.display": {
      "defaultWeight": "bold",
      "tokens": {
        "light": {
          "name": "heading.display.light",
          "value": { "fontSize": 30, "lineHeight": 40, "fontFamily": "Pretendard", "fontWeight": 300 },
          "role": "heading.display.light",
          "rationale": "페이지 최상위 제목. Light — 우아하고 가벼운 인상이 필요할 때",
          "constraints": { "usage": "페이지당 최대 1개" },
          "typography_source": "typography-1.light"
        },
        "regular": {
          "name": "heading.display.regular",
          "value": { "fontSize": 30, "lineHeight": 40, "fontFamily": "Pretendard", "fontWeight": 400 },
          "role": "heading.display.regular",
          "rationale": "페이지 최상위 제목. Regular — 편안한 톤의 제목",
          "constraints": { "usage": "페이지당 최대 1개" },
          "typography_source": "typography-1.regular"
        },
        "medium": {
          "name": "heading.display.medium",
          "value": { "fontSize": 30, "lineHeight": 40, "fontFamily": "Pretendard", "fontWeight": 500 },
          "role": "heading.display.medium",
          "rationale": "페이지 최상위 제목. Medium — 적당한 강조",
          "constraints": { "usage": "페이지당 최대 1개" },
          "typography_source": "typography-1.medium"
        },
        "semibold": {
          "name": "heading.display.semibold",
          "value": { "fontSize": 30, "lineHeight": 40, "fontFamily": "Pretendard", "fontWeight": 600 },
          "role": "heading.display.semibold",
          "rationale": "페이지 최상위 제목. SemiBold — 부제목과의 시각적 거리를 좁힐 때",
          "constraints": { "usage": "페이지당 최대 1개" },
          "typography_source": "typography-1.semibold"
        },
        "bold": {
          "name": "heading.display.bold",
          "value": { "fontSize": 30, "lineHeight": 40, "fontFamily": "Pretendard", "fontWeight": 700 },
          "role": "heading.display.bold",
          "rationale": "페이지 최상위 제목. Bold — 시각적 계층 최상단 (기본값)",
          "constraints": { "usage": "페이지당 최대 1개" },
          "typography_source": "typography-1.bold"
        }
      }
    },
    "heading.xl": {
      "defaultWeight": "bold",
      "tokens": {
        "light": {
          "name": "heading.xl.light",
          "value": { "fontSize": 26, "lineHeight": 35, "fontFamily": "Pretendard", "fontWeight": 300 },
          "role": "heading.xl.light",
          "rationale": "큰 제목. Light",
          "constraints": {},
          "typography_source": "typography-2.light"
        },
        "regular": {
          "name": "heading.xl.regular",
          "value": { "fontSize": 26, "lineHeight": 35, "fontFamily": "Pretendard", "fontWeight": 400 },
          "role": "heading.xl.regular",
          "rationale": "큰 제목. Regular",
          "constraints": {},
          "typography_source": "typography-2.regular"
        },
        "medium": {
          "name": "heading.xl.medium",
          "value": { "fontSize": 26, "lineHeight": 35, "fontFamily": "Pretendard", "fontWeight": 500 },
          "role": "heading.xl.medium",
          "rationale": "큰 제목. Medium",
          "constraints": {},
          "typography_source": "typography-2.medium"
        },
        "semibold": {
          "name": "heading.xl.semibold",
          "value": { "fontSize": 26, "lineHeight": 35, "fontFamily": "Pretendard", "fontWeight": 600 },
          "role": "heading.xl.semibold",
          "rationale": "큰 제목. SemiBold",
          "constraints": {},
          "typography_source": "typography-2.semibold"
        },
        "bold": {
          "name": "heading.xl.bold",
          "value": { "fontSize": 26, "lineHeight": 35, "fontFamily": "Pretendard", "fontWeight": 700 },
          "role": "heading.xl.bold",
          "rationale": "큰 제목. Bold (기본값)",
          "constraints": {},
          "typography_source": "typography-2.bold"
        }
      }
    },
    "heading.lg": {
      "defaultWeight": "semibold",
      "tokens": {
        "light": {
          "name": "heading.lg.light",
          "value": { "fontSize": 24, "lineHeight": 33, "fontFamily": "Pretendard", "fontWeight": 300 },
          "role": "heading.lg.light",
          "rationale": "조금 큰 제목. Light",
          "constraints": {},
          "typography_source": "sub-typography-5.light"
        },
        "regular": {
          "name": "heading.lg.regular",
          "value": { "fontSize": 24, "lineHeight": 33, "fontFamily": "Pretendard", "fontWeight": 400 },
          "role": "heading.lg.regular",
          "rationale": "조금 큰 제목. Regular",
          "constraints": {},
          "typography_source": "sub-typography-5.regular"
        },
        "medium": {
          "name": "heading.lg.medium",
          "value": { "fontSize": 24, "lineHeight": 33, "fontFamily": "Pretendard", "fontWeight": 500 },
          "role": "heading.lg.medium",
          "rationale": "조금 큰 제목. Medium",
          "constraints": {},
          "typography_source": "sub-typography-5.medium"
        },
        "semibold": {
          "name": "heading.lg.semibold",
          "value": { "fontSize": 24, "lineHeight": 33, "fontFamily": "Pretendard", "fontWeight": 600 },
          "role": "heading.lg.semibold",
          "rationale": "조금 큰 제목. SemiBold (기본값)",
          "constraints": {},
          "typography_source": "sub-typography-5.semibold"
        },
        "bold": {
          "name": "heading.lg.bold",
          "value": { "fontSize": 24, "lineHeight": 33, "fontFamily": "Pretendard", "fontWeight": 700 },
          "role": "heading.lg.bold",
          "rationale": "조금 큰 제목. Bold",
          "constraints": {},
          "typography_source": "sub-typography-5.bold"
        }
      }
    },
    "heading.md": {
      "defaultWeight": "semibold",
      "tokens": {
        "light": { "name": "heading.md.light", "value": { "fontSize": 22, "lineHeight": 31, "fontFamily": "Pretendard", "fontWeight": 300 }, "role": "heading.md.light", "rationale": "일반 제목. Light", "constraints": {}, "typography_source": "typography-3.light" },
        "regular": { "name": "heading.md.regular", "value": { "fontSize": 22, "lineHeight": 31, "fontFamily": "Pretendard", "fontWeight": 400 }, "role": "heading.md.regular", "rationale": "일반 제목. Regular", "constraints": {}, "typography_source": "typography-3.regular" },
        "medium": { "name": "heading.md.medium", "value": { "fontSize": 22, "lineHeight": 31, "fontFamily": "Pretendard", "fontWeight": 500 }, "role": "heading.md.medium", "rationale": "일반 제목. Medium", "constraints": {}, "typography_source": "typography-3.medium" },
        "semibold": { "name": "heading.md.semibold", "value": { "fontSize": 22, "lineHeight": 31, "fontFamily": "Pretendard", "fontWeight": 600 }, "role": "heading.md.semibold", "rationale": "일반 제목. SemiBold (기본값)", "constraints": {}, "typography_source": "typography-3.semibold" },
        "bold": { "name": "heading.md.bold", "value": { "fontSize": 22, "lineHeight": 31, "fontFamily": "Pretendard", "fontWeight": 700 }, "role": "heading.md.bold", "rationale": "일반 제목. Bold", "constraints": {}, "typography_source": "typography-3.bold" }
      }
    },
    "heading.sm": {
      "defaultWeight": "semibold",
      "tokens": {
        "light": { "name": "heading.sm.light", "value": { "fontSize": 20, "lineHeight": 29, "fontFamily": "Pretendard", "fontWeight": 300 }, "role": "heading.sm.light", "rationale": "작은 제목. Light", "constraints": {}, "typography_source": "typography-4.light" },
        "regular": { "name": "heading.sm.regular", "value": { "fontSize": 20, "lineHeight": 29, "fontFamily": "Pretendard", "fontWeight": 400 }, "role": "heading.sm.regular", "rationale": "작은 제목. Regular", "constraints": {}, "typography_source": "typography-4.regular" },
        "medium": { "name": "heading.sm.medium", "value": { "fontSize": 20, "lineHeight": 29, "fontFamily": "Pretendard", "fontWeight": 500 }, "role": "heading.sm.medium", "rationale": "작은 제목. Medium", "constraints": {}, "typography_source": "typography-4.medium" },
        "semibold": { "name": "heading.sm.semibold", "value": { "fontSize": 20, "lineHeight": 29, "fontFamily": "Pretendard", "fontWeight": 600 }, "role": "heading.sm.semibold", "rationale": "작은 제목. SemiBold (기본값)", "constraints": {}, "typography_source": "typography-4.semibold" },
        "bold": { "name": "heading.sm.bold", "value": { "fontSize": 20, "lineHeight": 29, "fontFamily": "Pretendard", "fontWeight": 700 }, "role": "heading.sm.bold", "rationale": "작은 제목. Bold", "constraints": {}, "typography_source": "typography-4.bold" }
      }
    },
    "body.lg": {
      "defaultWeight": "regular",
      "tokens": {
        "light": { "name": "body.lg.light", "value": { "fontSize": 19, "lineHeight": 28, "fontFamily": "Pretendard", "fontWeight": 300 }, "role": "body.lg.light", "rationale": "조금 큰 본문. Light", "constraints": {}, "typography_source": "sub-typography-8.light" },
        "regular": { "name": "body.lg.regular", "value": { "fontSize": 19, "lineHeight": 28, "fontFamily": "Pretendard", "fontWeight": 400 }, "role": "body.lg.regular", "rationale": "조금 큰 본문. Regular (기본값)", "constraints": {}, "typography_source": "sub-typography-8.regular" },
        "medium": { "name": "body.lg.medium", "value": { "fontSize": 19, "lineHeight": 28, "fontFamily": "Pretendard", "fontWeight": 500 }, "role": "body.lg.medium", "rationale": "조금 큰 본문. Medium — 본문 내 강조", "constraints": {}, "typography_source": "sub-typography-8.medium" },
        "semibold": { "name": "body.lg.semibold", "value": { "fontSize": 19, "lineHeight": 28, "fontFamily": "Pretendard", "fontWeight": 600 }, "role": "body.lg.semibold", "rationale": "조금 큰 본문. SemiBold", "constraints": {}, "typography_source": "sub-typography-8.semibold" },
        "bold": { "name": "body.lg.bold", "value": { "fontSize": 19, "lineHeight": 28, "fontFamily": "Pretendard", "fontWeight": 700 }, "role": "body.lg.bold", "rationale": "조금 큰 본문. Bold", "constraints": {}, "typography_source": "sub-typography-8.bold" }
      }
    },
    "body.md": {
      "defaultWeight": "regular",
      "tokens": {
        "light": { "name": "body.md.light", "value": { "fontSize": 17, "lineHeight": 25.5, "fontFamily": "Pretendard", "fontWeight": 300 }, "role": "body.md.light", "rationale": "일반 본문. Light", "constraints": { "usage": "기본 본문 텍스트 — 최소 가독성 권장 사이즈" }, "typography_source": "typography-5.light" },
        "regular": { "name": "body.md.regular", "value": { "fontSize": 17, "lineHeight": 25.5, "fontFamily": "Pretendard", "fontWeight": 400 }, "role": "body.md.regular", "rationale": "일반 본문. Regular (기본값) — 가장 많이 사용되는 텍스트 스타일", "constraints": { "usage": "기본 본문 텍스트" }, "typography_source": "typography-5.regular" },
        "medium": { "name": "body.md.medium", "value": { "fontSize": 17, "lineHeight": 25.5, "fontFamily": "Pretendard", "fontWeight": 500 }, "role": "body.md.medium", "rationale": "일반 본문. Medium — 본문 내 강조", "constraints": {}, "typography_source": "typography-5.medium" },
        "semibold": { "name": "body.md.semibold", "value": { "fontSize": 17, "lineHeight": 25.5, "fontFamily": "Pretendard", "fontWeight": 600 }, "role": "body.md.semibold", "rationale": "일반 본문. SemiBold", "constraints": {}, "typography_source": "typography-5.semibold" },
        "bold": { "name": "body.md.bold", "value": { "fontSize": 17, "lineHeight": 25.5, "fontFamily": "Pretendard", "fontWeight": 700 }, "role": "body.md.bold", "rationale": "일반 본문. Bold", "constraints": {}, "typography_source": "typography-5.bold" }
      }
    },
    "body.sm": {
      "defaultWeight": "regular",
      "tokens": {
        "light": { "name": "body.sm.light", "value": { "fontSize": 15, "lineHeight": 22.5, "fontFamily": "Pretendard", "fontWeight": 300 }, "role": "body.sm.light", "rationale": "작은 본문. Light", "constraints": {}, "typography_source": "typography-6.light" },
        "regular": { "name": "body.sm.regular", "value": { "fontSize": 15, "lineHeight": 22.5, "fontFamily": "Pretendard", "fontWeight": 400 }, "role": "body.sm.regular", "rationale": "작은 본문. Regular (기본값)", "constraints": {}, "typography_source": "typography-6.regular" },
        "medium": { "name": "body.sm.medium", "value": { "fontSize": 15, "lineHeight": 22.5, "fontFamily": "Pretendard", "fontWeight": 500 }, "role": "body.sm.medium", "rationale": "작은 본문. Medium", "constraints": {}, "typography_source": "typography-6.medium" },
        "semibold": { "name": "body.sm.semibold", "value": { "fontSize": 15, "lineHeight": 22.5, "fontFamily": "Pretendard", "fontWeight": 600 }, "role": "body.sm.semibold", "rationale": "작은 본문. SemiBold", "constraints": {}, "typography_source": "typography-6.semibold" },
        "bold": { "name": "body.sm.bold", "value": { "fontSize": 15, "lineHeight": 22.5, "fontFamily": "Pretendard", "fontWeight": 700 }, "role": "body.sm.bold", "rationale": "작은 본문. Bold", "constraints": {}, "typography_source": "typography-6.bold" }
      }
    },
    "caption.md": {
      "defaultWeight": "regular",
      "tokens": {
        "light": { "name": "caption.md.light", "value": { "fontSize": 13, "lineHeight": 19.5, "fontFamily": "Pretendard", "fontWeight": 300 }, "role": "caption.md.light", "rationale": "캡션. Light", "constraints": {}, "typography_source": "typography-7.light" },
        "regular": { "name": "caption.md.regular", "value": { "fontSize": 13, "lineHeight": 19.5, "fontFamily": "Pretendard", "fontWeight": 400 }, "role": "caption.md.regular", "rationale": "캡션. Regular (기본값) — 보조 정보, 각주", "constraints": {}, "typography_source": "typography-7.regular" },
        "medium": { "name": "caption.md.medium", "value": { "fontSize": 13, "lineHeight": 19.5, "fontFamily": "Pretendard", "fontWeight": 500 }, "role": "caption.md.medium", "rationale": "캡션. Medium", "constraints": {}, "typography_source": "typography-7.medium" },
        "semibold": { "name": "caption.md.semibold", "value": { "fontSize": 13, "lineHeight": 19.5, "fontFamily": "Pretendard", "fontWeight": 600 }, "role": "caption.md.semibold", "rationale": "캡션. SemiBold", "constraints": {}, "typography_source": "typography-7.semibold" },
        "bold": { "name": "caption.md.bold", "value": { "fontSize": 13, "lineHeight": 19.5, "fontFamily": "Pretendard", "fontWeight": 700 }, "role": "caption.md.bold", "rationale": "캡션. Bold", "constraints": {}, "typography_source": "typography-7.bold" }
      }
    },
    "caption.sm": {
      "defaultWeight": "regular",
      "tokens": {
        "light": { "name": "caption.sm.light", "value": { "fontSize": 11, "lineHeight": 16.5, "fontFamily": "Pretendard", "fontWeight": 300 }, "role": "caption.sm.light", "rationale": "초소형 텍스트. Light", "constraints": { "forbidden_when": ["필수 정보 표시"] }, "typography_source": "sub-typography-13.light" },
        "regular": { "name": "caption.sm.regular", "value": { "fontSize": 11, "lineHeight": 16.5, "fontFamily": "Pretendard", "fontWeight": 400 }, "role": "caption.sm.regular", "rationale": "초소형 텍스트. Regular (기본값) — 법적 고지, 미세 정보", "constraints": { "forbidden_when": ["필수 정보 표시"] }, "typography_source": "sub-typography-13.regular" },
        "medium": { "name": "caption.sm.medium", "value": { "fontSize": 11, "lineHeight": 16.5, "fontFamily": "Pretendard", "fontWeight": 500 }, "role": "caption.sm.medium", "rationale": "초소형 텍스트. Medium", "constraints": { "forbidden_when": ["필수 정보 표시"] }, "typography_source": "sub-typography-13.medium" },
        "semibold": { "name": "caption.sm.semibold", "value": { "fontSize": 11, "lineHeight": 16.5, "fontFamily": "Pretendard", "fontWeight": 600 }, "role": "caption.sm.semibold", "rationale": "초소형 텍스트. SemiBold", "constraints": { "forbidden_when": ["필수 정보 표시"] }, "typography_source": "sub-typography-13.semibold" },
        "bold": { "name": "caption.sm.bold", "value": { "fontSize": 11, "lineHeight": 16.5, "fontFamily": "Pretendard", "fontWeight": 700 }, "role": "caption.sm.bold", "rationale": "초소형 텍스트. Bold", "constraints": { "forbidden_when": ["필수 정보 표시"] }, "typography_source": "sub-typography-13.bold" }
      }
    }
  }
};
const CONSTRAINTS = {
  "rules": [
    {
      "id": "primary-cta-limit",
      "description": "primary.normal CTA는 화면당 최대 1개",
      "target": "primary.normal",
      "rule": "max_per_screen",
      "value": 1,
      "severity": "error",
      "rationale": "다수의 주요 CTA는 사용자 의사결정을 방해한다"
    },
    {
      "id": "danger-confirm",
      "description": "비가역적 액션에 primary.normal 사용 금지 — status.error 사용",
      "target": "primary.normal",
      "rule": "forbidden_when",
      "value": "consequence=irreversible without confirm-dialog",
      "severity": "error",
      "rationale": "돌이킬 수 없는 액션은 위험 색상으로 경고해야 한다"
    },
    {
      "id": "contrast-aa-text",
      "description": "모든 label 토큰은 background.normal 위에서 WCAG AA 준수",
      "target": ["label.normal", "label.strong", "label.neutral"],
      "rule": "min_contrast_ratio",
      "value": 4.5,
      "against": "background.normal",
      "severity": "error",
      "rationale": "접근성 필수 요건. label.alternative 이하는 보조 정보로 예외"
    },
    {
      "id": "contrast-aa-primary",
      "description": "primary 토큰은 static.white 위에서 WCAG AA 준수",
      "target": ["primary.normal", "primary.strong", "primary.heavy"],
      "rule": "min_contrast_ratio",
      "value": 4.5,
      "against": "static.white",
      "severity": "error",
      "rationale": "버튼 텍스트 가독성 보장"
    },
    {
      "id": "status-pairing",
      "description": "status 토큰은 대응하는 .bg 토큰과 함께 사용 권장",
      "target": ["status.error", "status.success", "status.warning", "status.info"],
      "rule": "pair_with",
      "value": "{token}.bg",
      "severity": "warning",
      "rationale": "상태 메시지는 배경색과 함께 사용해야 시각적 맥락이 명확하다"
    },
    {
      "id": "display-heading-limit",
      "description": "heading.display는 페이지당 최대 1개",
      "target": "heading.display.*",
      "rule": "max_per_page",
      "value": 1,
      "severity": "warning",
      "rationale": "시각적 계층의 최상단은 하나여야 혼란이 없다"
    },
    {
      "id": "min-readable-size",
      "description": "caption.sm(11px)은 필수 정보에 사용 금지",
      "target": "caption.sm.*",
      "rule": "forbidden_when",
      "value": "content=필수 정보",
      "severity": "error",
      "rationale": "11px 이하는 가독성이 낮아 필수 정보에 부적합"
    },
    {
      "id": "body-default-recommendation",
      "description": "본문 텍스트는 body.md(17px) 이상 권장",
      "target": "body.*",
      "rule": "min_font_size",
      "value": 17,
      "severity": "warning",
      "rationale": "장문 콘텐츠의 가독성을 위한 최소 권장 사이즈"
    },
    {
      "id": "opacity-range-fill",
      "description": "fill 토큰의 opacity는 0.02-0.12 범위",
      "target": ["fill.normal", "fill.strong", "fill.alternative"],
      "rule": "opacity_range",
      "value": { "min": 0.02, "max": 0.12 },
      "severity": "error",
      "rationale": "fill은 미세한 영역 구분 용도로, 너무 진하면 역할이 변질된다"
    },
    {
      "id": "opacity-range-interaction",
      "description": "interaction 토큰의 opacity는 0.02-0.15 범위",
      "target": ["interaction.inactive", "interaction.disable"],
      "rule": "opacity_range",
      "value": { "min": 0.02, "max": 0.15 },
      "severity": "error",
      "rationale": "상호작용 상태는 배경과 구분되되 콘텐츠를 압도하면 안 된다"
    },
    {
      "id": "material-blur-required",
      "description": "material 토큰은 backdrop-blur와 반드시 함께 사용",
      "target": ["material.thin", "material.regular", "material.thick"],
      "rule": "requires_css_property",
      "value": "backdrop-filter: blur()",
      "severity": "error",
      "rationale": "blur 없는 반투명 배경은 글래스모피즘이 아니라 단순 투명이다"
    },
    {
      "id": "inverse-context",
      "description": "inverse 토큰은 inverse.background 위에서만 사용",
      "target": ["inverse.label", "inverse.primary"],
      "rule": "requires_context",
      "value": "inverse.background",
      "severity": "error",
      "rationale": "반전 색상은 반전 배경 없이 사용하면 가독성이 보장되지 않는다"
    },
    {
      "id": "elevation-hierarchy",
      "description": "elevation 레벨은 시각적 계층을 반영해야 한다. 하위 요소가 상위 요소보다 높은 elevation을 가질 수 없다",
      "target": ["elevation.low", "elevation.mid", "elevation.high", "elevation.highest", "elevation.sticky"],
      "rule": "hierarchy_order",
      "value": ["none", "low", "mid", "high", "highest", "sticky"],
      "severity": "warning",
      "rationale": "그림자 계층이 UI 계층과 불일치하면 공간 인지에 혼란을 준다"
    },
    {
      "id": "elevation-sticky-restriction",
      "description": "elevation.sticky는 position: sticky/fixed 요소에만 사용",
      "target": "elevation.sticky",
      "rule": "requires_css_property",
      "value": "position: sticky | fixed",
      "severity": "error",
      "rationale": "가장 강한 그림자를 일반 콘텐츠에 사용하면 시각적 계층이 무너진다"
    },
    {
      "id": "spacing-consistency",
      "description": "같은 컨텍스트 내에서는 동일한 spacing 토큰 사용",
      "target": "spacing.*",
      "rule": "consistency_within_context",
      "severity": "warning",
      "rationale": "리듬감 있는 간격은 시각적 일관성의 핵심이다"
    },
    {
      "id": "radius-proportion",
      "description": "radius는 요소 크기에 비례해야 한다. 작은 요소에 radius.xl 이상 사용 금지",
      "target": ["radius.xl"],
      "rule": "min_element_size",
      "value": { "width": 120, "height": 48 },
      "severity": "warning",
      "rationale": "요소보다 큰 radius는 의도치 않은 형태를 만든다"
    },
    {
      "id": "border-color-pairing",
      "description": "border 토큰은 반드시 semantic color의 line 카테고리 색상과 함께 사용",
      "target": ["border.thin", "border.medium", "border.thick", "border.heavy"],
      "rule": "pair_with_category",
      "value": "line.*",
      "severity": "warning",
      "rationale": "보더 두께와 색상은 분리된 토큰으로, 함께 조합해야 완전한 보더 스타일이 된다"
    }
  ]
};
const SEMANTIC_ELEVATION = {
  "reference": "Apple HIG 기반. 다중 레이어 그림자로 자연스러운 깊이 표현. 레벨이 높을수록 표면이 사용자에게 가까움",
  "tokens": [
    {
      "name": "elevation.none",
      "value": { "level": 0, "shadows": [] },
      "role": "elevation.none",
      "rationale": "그림자 없음. 배경과 동일 평면에 있는 요소",
      "constraints": { "usage": "인라인 콘텐츠, 구분선으로만 분리되는 영역" },
      "elevation_source": "0"
    },
    {
      "name": "elevation.low",
      "value": {
        "level": 1,
        "shadows": [
          { "offsetX": 0, "offsetY": 1, "blur": 3, "spread": 0, "color": "#191F28", "opacity": 0.08 },
          { "offsetX": 0, "offsetY": 1, "blur": 2, "spread": 0, "color": "#191F28", "opacity": 0.04 }
        ]
      },
      "role": "elevation.low",
      "rationale": "미세한 떠오름. 카드, 리스트 아이템 등 표면이 배경보다 약간 위에 있음을 암시",
      "constraints": { "usage": "카드, 타일, 리스트 아이템" },
      "elevation_source": "1"
    },
    {
      "name": "elevation.mid",
      "value": {
        "level": 2,
        "shadows": [
          { "offsetX": 0, "offsetY": 2, "blur": 8, "spread": 0, "color": "#191F28", "opacity": 0.08 },
          { "offsetX": 0, "offsetY": 1, "blur": 4, "spread": 0, "color": "#191F28", "opacity": 0.04 }
        ]
      },
      "role": "elevation.mid",
      "rationale": "중간 떠오름. 드롭다운, 팝오버 등 콘텐츠 위에 일시적으로 나타나는 표면",
      "constraints": { "usage": "드롭다운 메뉴, 팝오버, FAB" },
      "elevation_source": "2"
    },
    {
      "name": "elevation.high",
      "value": {
        "level": 3,
        "shadows": [
          { "offsetX": 0, "offsetY": 8, "blur": 24, "spread": 0, "color": "#191F28", "opacity": 0.12 },
          { "offsetX": 0, "offsetY": 2, "blur": 8, "spread": 0, "color": "#191F28", "opacity": 0.04 }
        ]
      },
      "role": "elevation.high",
      "rationale": "높은 떠오름. 모달, 바텀시트 등 전체 콘텐츠 위에 오버레이되는 표면",
      "constraints": { "usage": "모달, 바텀시트, 다이얼로그" },
      "elevation_source": "3"
    },
    {
      "name": "elevation.highest",
      "value": {
        "level": 4,
        "shadows": [
          { "offsetX": 0, "offsetY": 16, "blur": 48, "spread": 0, "color": "#191F28", "opacity": 0.16 },
          { "offsetX": 0, "offsetY": 4, "blur": 16, "spread": 0, "color": "#191F28", "opacity": 0.04 }
        ]
      },
      "role": "elevation.highest",
      "rationale": "최고 떠오름. 토스트, 알림 등 모든 콘텐츠 최상위에 표시되는 요소",
      "constraints": { "usage": "토스트, 시스템 알림, 긴급 오버레이" },
      "elevation_source": "4"
    },
    {
      "name": "elevation.sticky",
      "value": {
        "level": 5,
        "shadows": [
          { "offsetX": 0, "offsetY": 24, "blur": 64, "spread": 0, "color": "#191F28", "opacity": 0.2 },
          { "offsetX": 0, "offsetY": 8, "blur": 24, "spread": 0, "color": "#191F28", "opacity": 0.06 }
        ]
      },
      "role": "elevation.sticky",
      "rationale": "고정 요소. 네비게이션 바, 스티키 헤더 등 스크롤 시 고정되는 표면에 드라마틱한 그림자",
      "constraints": { "usage": "스티키 헤더, 고정 네비게이션. 일반 콘텐츠에 사용 금지" },
      "elevation_source": "5"
    }
  ]
};
const SEMANTIC_SPACING = {
  "base": 4,
  "unit": "px",
  "tokens": [
    {
      "name": "spacing.none",
      "value": 0,
      "role": "spacing.none",
      "rationale": "간격 없음",
      "constraints": {},
      "spacing_source": "0"
    },
    {
      "name": "spacing.xxs",
      "value": 4,
      "role": "spacing.xxs",
      "rationale": "최소 간격. 아이콘과 텍스트, 인라인 요소 사이",
      "constraints": { "usage": "아이콘-텍스트 간격, 뱃지 내부 패딩" },
      "spacing_source": "1"
    },
    {
      "name": "spacing.xs",
      "value": 8,
      "role": "spacing.xs",
      "rationale": "매우 작은 간격. 관련 요소 간 밀접한 그룹핑",
      "constraints": { "usage": "칩 내부 패딩, 인풋 내부 좌우 패딩" },
      "spacing_source": "2"
    },
    {
      "name": "spacing.sm",
      "value": 12,
      "role": "spacing.sm",
      "rationale": "작은 간격. 같은 그룹 내 요소 간 간격",
      "constraints": { "usage": "폼 필드 간 간격, 리스트 아이템 내부" },
      "spacing_source": "3"
    },
    {
      "name": "spacing.md",
      "value": 16,
      "role": "spacing.md",
      "rationale": "기본 간격. 가장 범용적인 간격. 컴포넌트 내부 패딩",
      "constraints": { "usage": "카드 패딩, 버튼 좌우 패딩, 기본 여백" },
      "spacing_source": "4"
    },
    {
      "name": "spacing.lg",
      "value": 24,
      "role": "spacing.lg",
      "rationale": "큰 간격. 섹션 내 그룹 간 분리",
      "constraints": { "usage": "섹션 내 그룹 구분, 카드 간 간격" },
      "spacing_source": "6"
    },
    {
      "name": "spacing.xl",
      "value": 32,
      "role": "spacing.xl",
      "rationale": "매우 큰 간격. 섹션 간 분리",
      "constraints": { "usage": "섹션 간 간격, 페이지 좌우 마진" },
      "spacing_source": "8"
    },
    {
      "name": "spacing.xxl",
      "value": 48,
      "role": "spacing.xxl",
      "rationale": "최대 간격. 주요 섹션 간 큰 분리",
      "constraints": { "usage": "페이지 섹션 간 간격, 히어로 영역 패딩" },
      "spacing_source": "12"
    },
    {
      "name": "spacing.xxxl",
      "value": 64,
      "role": "spacing.xxxl",
      "rationale": "초대형 간격. 페이지 레벨 여백",
      "constraints": { "usage": "페이지 상하 마진, 랜딩 섹션 간격" },
      "spacing_source": "16"
    }
  ]
};
const SEMANTIC_RADIUS = {
  "unit": "px",
  "tokens": [
    {
      "name": "radius.none",
      "value": 0,
      "role": "radius.none",
      "rationale": "직각. 테이블, 전체 너비 배너 등 경계가 명확해야 하는 요소",
      "constraints": { "usage": "테이블, 구분선, 전체 너비 요소" },
      "radius_source": "0"
    },
    {
      "name": "radius.xs",
      "value": 4,
      "role": "radius.xs",
      "rationale": "미세한 라운드. 작은 인라인 요소에 부드러움 추가",
      "constraints": { "usage": "뱃지, 태그, 툴팁" },
      "radius_source": "4"
    },
    {
      "name": "radius.sm",
      "value": 8,
      "role": "radius.sm",
      "rationale": "작은 라운드. 입력 필드, 버튼 등 기본 인터랙티브 요소",
      "constraints": { "usage": "버튼, 인풋, 칩" },
      "radius_source": "8"
    },
    {
      "name": "radius.md",
      "value": 12,
      "role": "radius.md",
      "rationale": "중간 라운드. 카드, 모달 등 컨테이너 요소",
      "constraints": { "usage": "카드, 드롭다운, 팝오버" },
      "radius_source": "12"
    },
    {
      "name": "radius.lg",
      "value": 16,
      "role": "radius.lg",
      "rationale": "큰 라운드. 모달, 바텀시트 등 큰 표면",
      "constraints": { "usage": "모달, 바텀시트, 다이얼로그" },
      "radius_source": "16"
    },
    {
      "name": "radius.xl",
      "value": 24,
      "role": "radius.xl",
      "rationale": "매우 큰 라운드. 장식적 요소, 이미지 컨테이너",
      "constraints": { "usage": "히어로 카드, 프로모션 배너" },
      "radius_source": "24"
    },
    {
      "name": "radius.full",
      "value": 9999,
      "role": "radius.full",
      "rationale": "완전한 원형. 아바타, 토글, 필 버튼",
      "constraints": { "usage": "아바타, 원형 버튼, 토글, 필(pill) 형태" },
      "radius_source": "full"
    }
  ]
};
const SEMANTIC_BORDER = {
  "unit": "px",
  "tokens": [
    {
      "name": "border.none",
      "value": { "width": 0, "style": "none" },
      "role": "border.none",
      "rationale": "보더 없음",
      "constraints": {},
      "border_source": "0"
    },
    {
      "name": "border.thin",
      "value": { "width": 1, "style": "solid" },
      "role": "border.thin",
      "rationale": "기본 보더. 카드 외곽선, 입력 필드, 구분선에 가장 범용적으로 사용",
      "constraints": { "usage": "인풋 보더, 카드 외곽선, 리스트 구분선", "color": "line.normal 또는 line.solid와 함께" },
      "border_source": "1"
    },
    {
      "name": "border.medium",
      "value": { "width": 1.5, "style": "solid" },
      "role": "border.medium",
      "rationale": "중간 보더. 포커스 링, 선택된 상태 표시에 사용. 1px보다 명확한 시각적 피드백",
      "constraints": { "usage": "포커스 링, 선택 상태 보더", "color": "primary.normal 또는 line.solid와 함께" },
      "border_source": "1.5"
    },
    {
      "name": "border.thick",
      "value": { "width": 2, "style": "solid" },
      "role": "border.thick",
      "rationale": "두꺼운 보더. 강조된 선택 상태, 액티브 탭 인디케이터",
      "constraints": { "usage": "활성 탭, 강조 선택 상태, 프로그레스 바" },
      "border_source": "2"
    },
    {
      "name": "border.heavy",
      "value": { "width": 4, "style": "solid" },
      "role": "border.heavy",
      "rationale": "가장 두꺼운 보더. 장식적 구분, 액센트 라인",
      "constraints": { "usage": "인용 블록 좌측 라인, 섹션 액센트 보더. 일반 UI에 남용 금지" },
      "border_source": "4"
    }
  ]
};
