/**
 * 전세계 약물 검색 서비스
 * - 국내: 의약품안전나라 (식약처) - 추후 연동
 * - 해외: OpenFDA API (미국 FDA)
 */

export interface DrugSearchResult {
  id: string;
  name: string;
  brandName?: string;
  genericName?: string;
  manufacturer?: string;
  activeIngredients: string[];
  dosageForm?: string;
  route?: string;
  source: "korea" | "fda" | "user";
  sourceLabel: string;
  country?: string;
}

export interface SearchResponse {
  results: DrugSearchResult[];
  total: number;
  hasMore: boolean;
}

// OpenFDA API를 통한 약물 검색
export async function searchDrugsGlobal(
  query: string,
  limit: number = 20
): Promise<SearchResponse> {
  if (!query || query.length < 2) {
    return { results: [], total: 0, hasMore: false };
  }

  const results: DrugSearchResult[] = [];

  // 1. OpenFDA 검색 (미국 FDA)
  try {
    const fdaResults = await searchOpenFDA(query, limit);
    results.push(...fdaResults);
  } catch (error) {
    console.error("OpenFDA search error:", error);
  }

  // 2. 국내 데이터 (목업 - 추후 실제 API 연동)
  const koreaResults = searchKoreaMock(query);
  results.push(...koreaResults);

  // 중복 제거 (이름 기준)
  const uniqueResults = results.reduce((acc, curr) => {
    const key = curr.name.toLowerCase();
    if (!acc.find((r) => r.name.toLowerCase() === key)) {
      acc.push(curr);
    }
    return acc;
  }, [] as DrugSearchResult[]);

  return {
    results: uniqueResults.slice(0, limit),
    total: uniqueResults.length,
    hasMore: uniqueResults.length > limit,
  };
}

// OpenFDA API 검색
async function searchOpenFDA(
  query: string,
  limit: number
): Promise<DrugSearchResult[]> {
  const encodedQuery = encodeURIComponent(query);
  const url = `https://api.fda.gov/drug/label.json?search=(openfda.brand_name:"${encodedQuery}"+openfda.generic_name:"${encodedQuery}")&limit=${limit}`;

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 }, // 1시간 캐시
    });

    if (!response.ok) {
      if (response.status === 404) {
        // 결과 없음
        return [];
      }
      throw new Error(`OpenFDA API error: ${response.status}`);
    }

    const data = await response.json();

    return (data.results || []).map((item: OpenFDADrugLabel, index: number) => {
      const openfda = item.openfda || {};
      const brandNames = openfda.brand_name || [];
      const genericNames = openfda.generic_name || [];
      const manufacturers = openfda.manufacturer_name || [];
      const substances = openfda.substance_name || [];
      const routes = openfda.route || [];
      const dosageForms = openfda.dosage_form || [];

      return {
        id: `fda-${openfda.spl_id?.[0] || index}-${Date.now()}`,
        name: brandNames[0] || genericNames[0] || "Unknown",
        brandName: brandNames[0],
        genericName: genericNames[0],
        manufacturer: manufacturers[0],
        activeIngredients: substances.length > 0 ? substances : genericNames,
        dosageForm: dosageForms[0],
        route: routes[0],
        source: "fda" as const,
        sourceLabel: "FDA (미국)",
        country: "US",
      };
    });
  } catch (error) {
    console.error("OpenFDA fetch error:", error);
    return [];
  }
}

// 국내 약물 목업 데이터 (추후 실제 API 연동)
function searchKoreaMock(query: string): DrugSearchResult[] {
  const koreanDrugs: DrugSearchResult[] = [
    // 진통/해열제
    {
      id: "kr-1",
      name: "타이레놀 500mg",
      brandName: "타이레놀",
      genericName: "아세트아미노펜",
      manufacturer: "한국얀센",
      activeIngredients: ["아세트아미노펜 500mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-2",
      name: "판콜에이 내복액",
      brandName: "판콜에이",
      genericName: "아세트아미노펜 외",
      manufacturer: "동아제약",
      activeIngredients: ["아세트아미노펜", "클로르페니라민", "슈도에페드린"],
      dosageForm: "내복액",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-3",
      name: "게보린",
      brandName: "게보린",
      genericName: "이소프로필안티피린 외",
      manufacturer: "삼진제약",
      activeIngredients: ["이소프로필안티피린", "아세트아미노펜", "카페인"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-4",
      name: "부루펜 시럽",
      brandName: "부루펜",
      genericName: "이부프로펜",
      manufacturer: "삼일제약",
      activeIngredients: ["이부프로펜"],
      dosageForm: "시럽",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-5",
      name: "에어탈정",
      brandName: "에어탈",
      genericName: "아세클로페낙",
      manufacturer: "대웅제약",
      activeIngredients: ["아세클로페낙 100mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 소화제
    {
      id: "kr-6",
      name: "베아제정",
      brandName: "베아제",
      genericName: "판크레아틴 외",
      manufacturer: "대웅제약",
      activeIngredients: ["판크레아틴", "디메티콘"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-7",
      name: "훼스탈플러스정",
      brandName: "훼스탈플러스",
      genericName: "판크레아틴 외",
      manufacturer: "사노피아벤티스코리아",
      activeIngredients: ["판크레아틴", "담즙성분"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-8",
      name: "가스모틴정",
      brandName: "가스모틴",
      genericName: "모사프리드",
      manufacturer: "대웅제약",
      activeIngredients: ["모사프리드시트르산염 5mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 피부/외용제 - 판테놀 등
    {
      id: "kr-9",
      name: "판테놀연고",
      brandName: "판테놀",
      genericName: "덱스판테놀",
      manufacturer: "동국제약",
      activeIngredients: ["덱스판테놀 5%"],
      dosageForm: "연고",
      route: "외용",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-10",
      name: "비판텐연고",
      brandName: "비판텐",
      genericName: "덱스판테놀",
      manufacturer: "바이엘코리아",
      activeIngredients: ["덱스판테놀 5%"],
      dosageForm: "연고",
      route: "외용",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-11",
      name: "마데카솔연고",
      brandName: "마데카솔",
      genericName: "센텔라아시아티카 추출물",
      manufacturer: "동국제약",
      activeIngredients: ["센텔라아시아티카정량추출물"],
      dosageForm: "연고",
      route: "외용",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-12",
      name: "후시딘연고",
      brandName: "후시딘",
      genericName: "퓨시드산",
      manufacturer: "동화약품",
      activeIngredients: ["퓨시드산나트륨 2%"],
      dosageForm: "연고",
      route: "외용",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 비타민/영양제
    {
      id: "kr-13",
      name: "비타민C 1000mg",
      brandName: "고려은단 비타민C",
      genericName: "아스코르브산",
      manufacturer: "고려은단",
      activeIngredients: ["아스코르브산 1000mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-14",
      name: "비타민D 1000IU",
      brandName: "비타민D",
      genericName: "콜레칼시페롤",
      manufacturer: "종근당건강",
      activeIngredients: ["콜레칼시페롤 1000IU"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-15",
      name: "오메가3 1000mg",
      brandName: "오메가3",
      genericName: "EPA/DHA",
      manufacturer: "종근당건강",
      activeIngredients: ["EPA 360mg", "DHA 240mg"],
      dosageForm: "연질캡슐",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-16",
      name: "아로나민골드",
      brandName: "아로나민골드",
      genericName: "푸르설티아민 외",
      manufacturer: "일동제약",
      activeIngredients: ["푸르설티아민", "리보플라빈", "피리독신"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 감기약
    {
      id: "kr-17",
      name: "콘택600",
      brandName: "콘택600",
      genericName: "슈도에페드린 외",
      manufacturer: "글락소스미스클라인",
      activeIngredients: ["슈도에페드린", "클로르페니라민"],
      dosageForm: "캡슐",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-18",
      name: "화이투벤",
      brandName: "화이투벤",
      genericName: "아세트아미노펜 외",
      manufacturer: "종근당",
      activeIngredients: ["아세트아미노펜", "구아이페네신", "덱스트로메토르판"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 위장약
    {
      id: "kr-19",
      name: "겔포스",
      brandName: "겔포스",
      genericName: "알루미늄인산겔",
      manufacturer: "보령제약",
      activeIngredients: ["인산알루미늄겔"],
      dosageForm: "현탁액",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-20",
      name: "알마겔",
      brandName: "알마겔",
      genericName: "수산화알루미늄 외",
      manufacturer: "보령제약",
      activeIngredients: ["수산화알루미늄겔", "수산화마그네슘"],
      dosageForm: "현탁액",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-21",
      name: "탈시드정",
      brandName: "탈시드",
      genericName: "하이드로탈시트",
      manufacturer: "바이엘코리아",
      activeIngredients: ["하이드로탈시트 500mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 항히스타민/알레르기
    {
      id: "kr-22",
      name: "지르텍",
      brandName: "지르텍",
      genericName: "세티리진",
      manufacturer: "한국UCB",
      activeIngredients: ["세티리진염산염 10mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-23",
      name: "클라리틴",
      brandName: "클라리틴",
      genericName: "로라타딘",
      manufacturer: "바이엘코리아",
      activeIngredients: ["로라타딘 10mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-24",
      name: "알레그라",
      brandName: "알레그라",
      genericName: "펙소페나딘",
      manufacturer: "사노피아벤티스",
      activeIngredients: ["펙소페나딘염산염 180mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 안약
    {
      id: "kr-25",
      name: "인공눈물",
      brandName: "리프레쉬플러스",
      genericName: "카르복시메틸셀룰로오스",
      manufacturer: "한국알러간",
      activeIngredients: ["카르복시메틸셀룰로오스나트륨 0.5%"],
      dosageForm: "점안액",
      route: "점안",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 구강/인후
    {
      id: "kr-26",
      name: "스트렙실",
      brandName: "스트렙실",
      genericName: "아밀메타크레졸 외",
      manufacturer: "레킷벤키저",
      activeIngredients: ["아밀메타크레졸", "디클로로벤질알코올"],
      dosageForm: "로젠지",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 근육이완/진경제
    {
      id: "kr-27",
      name: "쏘팔메토",
      brandName: "쏘팔메토",
      genericName: "쏘팔메토 추출물",
      manufacturer: "종근당건강",
      activeIngredients: ["쏘팔메토열매추출물 320mg"],
      dosageForm: "연질캡슐",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-28",
      name: "부스코판",
      brandName: "부스코판",
      genericName: "부틸스코폴라민",
      manufacturer: "베링거인겔하임",
      activeIngredients: ["부틸스코폴라민브롬화물 10mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 멀미약
    {
      id: "kr-29",
      name: "키미테",
      brandName: "키미테",
      genericName: "디멘히드리네이트",
      manufacturer: "유한양행",
      activeIngredients: ["디멘히드리네이트 50mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 철분제
    {
      id: "kr-30",
      name: "훼럼포르테",
      brandName: "훼럼포르테",
      genericName: "건조황산제일철",
      manufacturer: "삼아제약",
      activeIngredients: ["건조황산제일철 256mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 추가 피부약
    {
      id: "kr-31",
      name: "덱스판테놀크림",
      brandName: "덱스판테놀",
      genericName: "덱스판테놀",
      manufacturer: "일동제약",
      activeIngredients: ["덱스판테놀 5%"],
      dosageForm: "크림",
      route: "외용",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-32",
      name: "하이드로코르티손연고",
      brandName: "락티케어HC",
      genericName: "히드로코르티손",
      manufacturer: "동국제약",
      activeIngredients: ["히드로코르티손 1%"],
      dosageForm: "연고",
      route: "외용",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 유산균
    {
      id: "kr-33",
      name: "비오플250",
      brandName: "비오플",
      genericName: "락토바실러스 람노서스",
      manufacturer: "일동제약",
      activeIngredients: ["락토바실러스 람노서스"],
      dosageForm: "캡슐",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-34",
      name: "듀오락",
      brandName: "듀오락",
      genericName: "프로바이오틱스",
      manufacturer: "쎌바이오텍",
      activeIngredients: ["락토바실러스", "비피도박테리움"],
      dosageForm: "캡슐",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    // 진해거담제
    {
      id: "kr-35",
      name: "뮤코스타정",
      brandName: "뮤코스타",
      genericName: "레바미피드",
      manufacturer: "대웅제약",
      activeIngredients: ["레바미피드 100mg"],
      dosageForm: "정제",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
    {
      id: "kr-36",
      name: "뮤테란캡슐",
      brandName: "뮤테란",
      genericName: "아세틸시스테인",
      manufacturer: "명인제약",
      activeIngredients: ["아세틸시스테인 200mg"],
      dosageForm: "캡슐",
      route: "경구",
      source: "korea",
      sourceLabel: "식약처 (한국)",
      country: "KR",
    },
  ];

  const lowerQuery = query.toLowerCase();
  
  // 더 유연한 검색: 부분 일치, 초성 검색 등
  return koreanDrugs.filter((drug) => {
    const searchTargets = [
      drug.name,
      drug.brandName,
      drug.genericName,
      drug.manufacturer,
      ...drug.activeIngredients,
    ].filter(Boolean).map(s => s!.toLowerCase());

    // 부분 일치 검색
    return searchTargets.some((target) => target.includes(lowerQuery));
  });
}

// OpenFDA 타입 정의
interface OpenFDADrugLabel {
  openfda?: {
    spl_id?: string[];
    brand_name?: string[];
    generic_name?: string[];
    manufacturer_name?: string[];
    substance_name?: string[];
    route?: string[];
    dosage_form?: string[];
  };
  purpose?: string[];
  warnings?: string[];
  indications_and_usage?: string[];
}

// 약물 상세 정보 조회 (OpenFDA)
export async function getDrugDetails(
  drugId: string
): Promise<DrugSearchResult | null> {
  // FDA 약물인 경우
  if (drugId.startsWith("fda-")) {
    const splId = drugId.split("-")[1];
    try {
      const url = `https://api.fda.gov/drug/label.json?search=openfda.spl_id:"${splId}"&limit=1`;
      const response = await fetch(url);
      if (!response.ok) return null;

      const data = await response.json();
      if (!data.results?.[0]) return null;

      const item = data.results[0];
      const openfda = item.openfda || {};

      return {
        id: drugId,
        name: openfda.brand_name?.[0] || openfda.generic_name?.[0] || "Unknown",
        brandName: openfda.brand_name?.[0],
        genericName: openfda.generic_name?.[0],
        manufacturer: openfda.manufacturer_name?.[0],
        activeIngredients:
          openfda.substance_name || openfda.generic_name || [],
        dosageForm: openfda.dosage_form?.[0],
        route: openfda.route?.[0],
        source: "fda",
        sourceLabel: "FDA (미국)",
        country: "US",
      };
    } catch {
      return null;
    }
  }

  return null;
}
