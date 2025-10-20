import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getS3Url } from "@/lib/s3";

// 상품 목록 조회
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 20;
    const skip = (page - 1) * limit;

    const products = await prisma.product.findMany({
      where: {
        status: "active",
      },
      include: {
        images: {
          orderBy: {
            order: "asc",
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    });

    const total = await prisma.product.count({
      where: {
        status: "active",
      },
    });

    return NextResponse.json({
      products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("상품 목록 조회 실패:", error);
    return NextResponse.json(
      { error: "상품 목록을 불러오는데 실패했습니다." },
      { status: 500 }
    );
  }
}

// 상품 등록
export async function POST(request) {
  try {
    const data = await request.json();
    const {
      title,
      description,
      price,
      category,
      condition,
      imageKeys,
      sellerId,
    } = data;

    // 데이터 검증
    if (!title || !price || !imageKeys || imageKeys.length === 0) {
      return NextResponse.json(
        { error: "필수 항목을 입력해주세요." },
        { status: 400 }
      );
    }

    console.log("상품 등록 요청:", { title, price, imageKeys });

    // 트랜잭션으로 상품과 이미지 함께 저장
    const product = await prisma.product.create({
      data: {
        title,
        description,
        price: parseInt(price),
        category,
        condition,
        sellerId,
        images: {
          create: imageKeys.map((key, index) => ({
            imageUrl: getS3Url(key),
            imageKey: key,
            order: index,
          })),
        },
      },
      include: {
        images: true,
      },
    });

    console.log("상품 등록 완료:", product.id);

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("상품 등록 실패:", error);
    return NextResponse.json(
      { error: "상품 등록에 실패했습니다: " + error.message },
      { status: 500 }
    );
  }
}
