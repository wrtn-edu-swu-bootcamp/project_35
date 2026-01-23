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
  ];

  const lowerQuery = query.toLowerCase();
  return koreanDrugs.filter(
    (drug) =>
      drug.name.toLowerCase().includes(lowerQuery) ||
      drug.brandName?.toLowerCase().includes(lowerQuery) ||
      drug.genericName?.toLowerCase().includes(lowerQuery) ||
      drug.activeIngredients.some((ing) =>
        ing.toLowerCase().includes(lowerQuery)
      )
  );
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
