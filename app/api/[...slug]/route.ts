import { NextRequest, NextResponse } from "next/server";
import {
  wasteOverview,
  monthlyWasteGeneration,
  activityLogs,
  verifications,
  facilitiesList,
  facilitiesLeaderboard,
  sludgeSummary,
  sludgeTrends,
  sludgeDistribution,
  domesticSummary,
  domesticTrends,
  domesticBreakdown,
  inboxData,
  mobileNotifications,
  mobileHistories,
  mobileHistoryDetails,
  chatHistory,
  authenticateMockUser,
} from "@/lib/mock-data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const path = slug.join("/");
  const { searchParams } = new URL(request.url);

  // 1. Dashboard Overview
  if (path === "waste-overview") {
    return NextResponse.json(wasteOverview);
  }

  if (path === "monthlyWasteGeneration") {
    return NextResponse.json(monthlyWasteGeneration);
  }

  // 2. Facilities
  if (path === "facilities/leaderboard") {
    return NextResponse.json({ data: facilitiesLeaderboard });
  }

  if (path === "facilities") {
    return NextResponse.json({ data: facilitiesList });
  }

  if (path.startsWith("facilities/")) {
    const id = path.replace("facilities/", "");
    const facility = facilitiesList.find((f) => String(f.id) === id);
    if (!facility) {
      return NextResponse.json({ message: "Facility not found" }, { status: 404 });
    }
    return NextResponse.json({ data: facility });
  }

  // 3. Activity Logs & Verifications
  if (path === "activityLogs") {
    const category = searchParams.get("category");
    const wasteType = searchParams.get("wasteType");

    let filtered = [...activityLogs];
    if (category) {
      filtered = filtered.filter(
        (log) => log.category?.toUpperCase() === category.toUpperCase()
      );
    }
    if (wasteType && wasteType !== "all") {
      filtered = filtered.filter((log) =>
        log.wasteType?.toLowerCase().includes(wasteType.toLowerCase())
      );
    }
    return NextResponse.json(filtered);
  }

  if (path.startsWith("activityLogs/")) {
    const id = path.replace("activityLogs/", "");
    const log = activityLogs.find((l) => String(l.id) === id);
    if (!log) {
      return NextResponse.json({ message: "Activity log not found" }, { status: 404 });
    }
    return NextResponse.json(log);
  }

  if (path.startsWith("verifications/")) {
    const logId = path.replace("verifications/", "");
    const verification = verifications.find(
      (v) => String(v.id) === logId || String(v.activityLogId) === logId
    );
    if (!verification) {
      return NextResponse.json({ message: "Verification not found" }, { status: 404 });
    }
    return NextResponse.json(verification);
  }

  // 4. Sludge Waste
  if (path === "sludgeSummary") {
    return NextResponse.json(sludgeSummary);
  }
  if (path === "sludgeTrends") {
    return NextResponse.json(sludgeTrends);
  }
  if (path === "sludgeDistribution") {
    return NextResponse.json(sludgeDistribution);
  }

  // 5. Domestic Waste
  if (path === "domesticSummary") {
    return NextResponse.json(domesticSummary);
  }
  if (path === "domesticTrends") {
    return NextResponse.json(domesticTrends);
  }
  if (path === "domesticBreakdown") {
    return NextResponse.json(domesticBreakdown);
  }

  // 6. Notifications & Inbox
  if (path === "inboxData") {
    return NextResponse.json(inboxData);
  }

  if (path === "mobileNotifications") {
    const role = searchParams.get("role");
    const isInbox = searchParams.get("isInbox");

    let filtered = [...mobileNotifications];
    if (role) {
      filtered = filtered.filter(
        (n) => n.role?.toLowerCase() === role.toLowerCase()
      );
    }
    if (isInbox !== null && isInbox !== undefined) {
      const boolVal = isInbox === "true";
      filtered = filtered.filter((n) => Boolean(n.isInbox) === boolVal);
    }
    return NextResponse.json(filtered);
  }

  // 7. Mobile History
  if (path === "mobileHistories") {
    const role = searchParams.get("role");
    let filtered = [...mobileHistories];
    if (role) {
      filtered = filtered.filter(
        (h) => h.role?.toLowerCase() === role.toLowerCase()
      );
    }
    return NextResponse.json(filtered);
  }

  if (path.startsWith("mobileHistoryDetails/")) {
    const id = path.replace("mobileHistoryDetails/", "");
    const detail = mobileHistoryDetails.find((d) => String(d.id) === id);
    if (!detail) {
      // Fallback detail so any item clicked during demo works
      return NextResponse.json(mobileHistoryDetails[0]);
    }
    return NextResponse.json(detail);
  }

  // 8. AI Chat
  if (path === "chatHistory") {
    return NextResponse.json(chatHistory);
  }

  return NextResponse.json(
    { message: `Route /api/${path} not found` },
    { status: 404 }
  );
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const path = slug.join("/");

  if (path === "auth/login") {
    try {
      const body = await request.json();
      const result = authenticateMockUser(body?.email || "", body?.password || "");
      return NextResponse.json(result);
    } catch {
      const result = authenticateMockUser("manager@kelola.com");
      return NextResponse.json(result);
    }
  }

  if (path === "chat") {
    return NextResponse.json({
      id: `msg-${Date.now()}`,
      role: "assistant",
      timestamp: new Date().toISOString(),
      blocks: [
        {
          type: "markdown",
          content: "Laporan terverifikasi oleh sistem Kelola. Data operasional siap diproses.",
        },
      ],
    });
  }

  return NextResponse.json({ message: "Success", status: 200 });
}
