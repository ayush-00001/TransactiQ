import { currentUser } from "@clerk/nextjs/server"
import { db } from "./prisma";

export const checkUser=async()=>{
    const user=await currentUser();
    if(!user){
        return null
    }
    try {
        const loggedInUser=await db.user.findUnique({
            where:{
                clerkUserId:user.id
            }
        })
        if(loggedInUser){
            return loggedInUser
        }
        const name=[user.firstName, user.lastName].filter(Boolean).join(" ") || null
        const newUser=await db.user.create({
            data:{
                clerkUserId:user.id,
                name,
                imageUrl:user.imageUrl,
                email:user.emailAddresses[0].emailAddress,
            },
        })
        return newUser;
    } catch (error) {
        // On the first request after sign-up the header and the page both call this at once.
        // If the other call already created the row, the unique constraint fails here: use that row.
        if(error.code==="P2002"){
            const existingUser=await db.user.findUnique({
                where:{
                    clerkUserId:user.id
                }
            })
            if(existingUser){
                return existingUser
            }
        }
        console.error("checkUser failed:", error.message)
        return null
    }
}