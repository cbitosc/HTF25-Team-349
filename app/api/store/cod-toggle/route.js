import prisma from "@/lib/prisma"
import authSeller from "@/middlewares/authSeller"
import { getAuth } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

export async function POST(request) {
    try {
        const { userId } = getAuth(request)
        const storeId = await authSeller(userId)

        if (!storeId) {
            return NextResponse.json({ error: 'not authorized' }, { status: 401 })
        }

        const { productId } = await request.json()

        if (!productId) {
            return NextResponse.json({ error: 'missing product id' }, { status: 400 })
        }

        // Get the product
        const product = await prisma.product.findUnique({
            where: { id: productId }
        })

        if (!product) {
            return NextResponse.json({ error: 'product not found' }, { status: 404 })
        }

        if (product.storeId !== storeId) {
            return NextResponse.json({ error: 'not authorized' }, { status: 401 })
        }

        // Toggle COD acceptance
        await prisma.product.update({
            where: { id: productId },
            data: { codAccepted: !product.codAccepted }
        })

        return NextResponse.json({ message: 'COD setting updated' })

    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: error.code || error.message }, { status: 400 })
    }
}
