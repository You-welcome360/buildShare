import { auth, clerkClient, clerkMiddleware } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export default clerkMiddleware(async (auth)=>{
  const {userId,orgId} = await auth();

  if(userId && !orgId){
    try {
      const client = await clerkClient();
      //check if user has an organization

      const {data:organizations} = await 
      client.users.getOrganizationMembershipList({userId:userId});

      if (organizations && organizations.length > 0){
        return NextResponse.next();
      }

      //if no organization
      const user = await client.users.getUser(userId);

      const orgName = user.fullName ? `${user.fullName}'s Organization`
      : user.firstName ? `${user.firstName}'s Organization`
      : user.emailAddresses[0].emailAddress ? `${user.emailAddresses[0].emailAddress}'s Organization`
      : "My Organization";
      
      //add organization to clerk
      await client.organizations.createOrganization({
        name: orgName,
        createdBy: userId
      })

      console.log('Auto created oranization:', orgName);
    } catch (error) {
      console.log(error);
      
    }
  }
  // console.log('allready created');
  
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};