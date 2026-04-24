SCIM requirements-20260318_180343-Meeting Recording
March 18, 2026, 5:03PM
26m 6s

Caspar Vogel started transcription

Caspar Vogel   0:03
We now cannot perfectly manage the admin roles for customers, right?

Chance Clark   0:08
Right, so.
Yeah, that's the problem. Right now, up-tempo users in our customer tenants are managed locally per tenant. So every user has an account per tenant. Every up-tempo admin has an account per tenant and supports.
obligations are to de-provision those users when someone leaves. But the thing is, is if you leave, if someone leaves, that might be like 100 plus, 200 tenants that we have to go and manually de-provision. So it's pretty much not getting done, I'm sure. And since support has changed hands in ownership several times in the past year,
I just know it's not getting done. So having SCIM integration capabilities would allow us to integrate Okta to our customer tenants. And then from there, we would be able to just say, okay, you're in this group, you get access to all customers or specific customers, et cetera, et cetera.

Caspar Vogel   0:53
Yeah.

Chance Clark   1:12
And so we want to be able to do that. So this is in our risk registry. We have it identified as one of the most critical risks because obviously if someone leaves, they could potentially still access customer data and we have no clue. We're trying to go through some audits to audit this, but we're just having.

Daniel Rodriguez   1:22
S.

Chance Clark   1:31
trouble getting the data to. So, but this is something we would need in order to mitigate or remediate this risk that we've identified.

Caspar Vogel   1:40
But...
Yeah, I want to say, I want to say great because it's more of a reason to build this and then more of a reason why this has a high value, but of course it's not great in the sense of the company, but at least it gives me more reason to work on it. So,

Chance Clark   1:43
We and one last.
Ohh yeah.

Caspar Vogel   2:02
How would you?
Ideally, use that right? We would have groups in Okta, I would assume, and we would have an admin group, and someone would then be the group member. We would move the colleague or the member to the admin group, and then based on...
The.
Membership.
It would automatically get the rights in all the instances or all the all the tenants that we have, right?

Chance Clark   2:36
Right.
Or real quick, we were planning, like, so we've gone, we went through this discussion earlier last year in late 2024 with Larry Gooderham. And so, yeah, the idea was to do something similar to that, but it needs to be on a curb.

Caspar Vogel   2:39
Will you, yeah?
Mm.

Chance Clark   2:57
per customer basis, which kind of sucks to a degree. But the reason being is because we don't want to just add someone to a group and just give them access to all customers. It needs to be least privileged as much as possible. Another key factor here is, you know, we just don't want to add.

Caspar Vogel   3:09
Yeah.

Chance Clark   3:18
like a dozen 20 people, you know, a tonne of people to a customer tenant because that raises some red flags to customers. And the way we're going to manage that is Okta has the capabilities of signing everyone in as a single user, like something called uptempo admin.
And so you would sign in into Okta with your account and to a customer on a customer using a customer tile. That tile would then sign you into the UpTempo admin account on the customer tenant. At least Okta told us that's feasible based on how we manage tokens or something like that.
George would know more, but he's not here anymore, so we'd have to look into how it's done, but that's how we wanted to manage that.

Caspar Vogel   4:00
Can you?
Can you, can you, can you repeat that? Or I will try to repeat it and you tell me if I'm off.

Daniel Rodriguez   4:08
The.

Caspar Vogel   4:14
So the.
The problem is that we we don't want to have, let's say, one group that would be called admin group, and whenever there's a user in that group, they automatically get access to all. That's something we don't want, because then we that would mean in in.
This, it would mean that.
We either have way too many people with access to all accounts, so the customer would see 20 admins of linked to a temple, which is too much, and we would be able to give the least required.
access that we should be giving. So you, the solution that you said was we could have...

Chance Clark   4:56
Right, right.

Caspar Vogel   5:05
customer tile account. So it's basically something like a, I would assume it's something like an admin access login that you could use after logging into Okta. Okay, sorry.

Chance Clark   5:14
Leicht.
That's A2 reef.
Yeah, to rephrase that, it is going to be an up-tempo admin account. It's a service account. And Okta would automatically log you in as that service account. So we're not creating dozens of users into each customer tenant.

Caspar Vogel   5:35
Mm.
Would we then have, would we have one admin group for every?
Customer.
Sands.

Chance Clark   5:50
Potentially so. And this is up for discussion. We could potentially give just like, like for instance, support needs access to all customers. That's a given. But if like, let's say we have a user in sales, you know, someone in EMEA may not need access to the US customers and vice versa.

Caspar Vogel   5:50
The.

Chance Clark   6:13
And we have like contractual requirements around that too. So we would have to put them in a customer specific group to give them access to a specific customer or assign them the app or something like that.
Daniel, is that tracking with you? These are conversations I've had with George, and honestly, this is probably the first you're hearing of it, but...

Daniel Rodriguez   6:39
Yeah, I need to, I need more context on this on this part. I mean, everything prior to that, it's like, yes, like, you know, like we are gonna have several different groups that dictate your permissions, whatever they're accessing, and you know, we can probably be very, we can probably make as strict as you want, we can make it as lenient as you want.

Chance Clark   6:42
Yeah, yeah.

Daniel Rodriguez   6:59
I mean, the nice thing, like Chance is saying, is like, hey, once it's controlled via Okta and someone's left, they're like, they're going to lose those permissions day one, unless somehow we forget about it.

Caspar Vogel   7:07
Yeah.
Yeah, totally, totally makes sense. I guess for customers, it wouldn't, or let's say that's a use case that isn't relevant for customers because they would have one instance anyway.

Chance Clark   7:12
Yeah.

Daniel Rodriguez   7:23
Mhm.

Caspar Vogel   7:26
But so it's specific to us to have.
Uh, let's say that.
Or maybe it's even not specific to us, because customers could have a staging system and a regular system, so...

Chance Clark   7:40
Mhm, that's so say.
Yeah, I was going to say that if a customer has a staging system, it would be relevant.

Caspar Vogel   7:45
Yeah.

Chance Clark   7:50
But reasons why customers want skim.

Caspar Vogel   7:50
Yeah.

Chance Clark   7:55
is so they can auto provision themselves. Like right now, the way it works is they set up SSO and then they set up the account on up tempo and then that creates the connection. But the thing is, if you deactivate them in SSO, it doesn't necessarily deactivate them in up tempo. Then you have to go manually activate it there.

Daniel Rodriguez   8:14
Yeah.

Chance Clark   8:15
And so that's where, like what I've seen in RFPs as customers want SCIM, they want auto provisioning, they want to be able to auto put people in specific roles and groups. And right now I think that's capable via APIs, but you know, using technology like SCIM is what's preferred. You know, like for instance, RIT.

Caspar Vogel   8:15
Yeah.

Chance Clark   8:38
Not every IT team is equipped to just go start building APIs, because that's a particular skill set that a lot of IT teams just don't have these days. So having SCIM, which is more of a curated experience, would be better for a lot of investors, especially customers that aren't necessarily enterprise level or have skilled IT staff that's able to do that.

Caspar Vogel   8:43
Yeah.
Yeah, for sure. We have, for me, there's two levels to this. One is we were using SSO groups with Brandmaker, and the group would then determine which roles you have in the modules. Now, we don't have that with, we don't have that with Allocatia or with UpTempo 2.0.
And my hope is that when using skim, we could skip this SSO groups because we wouldn't need to.
Change the login, let's say the SSO protocol, and then send the SSO group.
And the second part is that with SCIM, we can actually make a, we know how many users are in which group.

Daniel Rodriguez   10:07
I.

Caspar Vogel   10:08
in the tool to be able to say, well, you still have this one group, but nobody is linked to the group, for example, or you have a, still, this person is still linked to the group, and that's the.
That's the permissions that they would have, um, so...

Chance Clark   10:24
Yeah.

Caspar Vogel   10:28
Yeah, and I would say the biggest use case are huge customers that are so big that almost on a daily basis something changes. So if you look at IBM, you have 1000 users and
just think of what the percentage is of users just leaving the company. If, let's say, 10% leave the company in a year, then you almost need to adjust on a weekly basis who's leaving.

Chance Clark   10:55
Yeah.

Daniel Rodriguez   10:56
Mhm.

Chance Clark   10:59
Yeah, it was a 10% turnover, you know, it's 100 users per year. That's like, yeah, at least some, like you said, at least.
You know, somebody weekly is leaving and then that's just turnover. Then you got another 10% backfilling those positions. So 20% change in users per year.

Caspar Vogel   11:16
Exactly.
And what's happening even more is people changing the offer, changing the department. So they might be marketing for EMEA, and then the next day they are marketing US, and they shouldn't be accessing some budgets in EMEA anymore.
The other way around, so...

Chance Clark   11:40
Right, so segregation of duties type stuff as well. That makes sense. I think another thing you need to consider is compatibility. This is an area I'm not familiar with, but I do see it come up in questionnaires occasionally. Customers want to know if SCIM's going to work in their Okta, their OpenID, their Azure, you know, that type of thing. Their, yeah, Intra ID, excuse me.

Caspar Vogel   11:40
Yeah, agree.

Chance Clark   12:02
So just making sure the capability, like it has capabilities for your top platforms. I don't know if that means you have to develop SCIM for each platform, but something you got to consider as well, because that comes up in questionnaires and not every customer has Okta.

Caspar Vogel   12:23
Yeah, when you like it, I would try to go for like a 90% approach or so, and I would hope that's covering the top.

Chance Clark   12:29
Yeah.

Caspar Vogel   12:32
Three or four would would lead there. Is that something that you would agree with, or is that is that off? Is it?

Chance Clark   12:42
Oh, yeah, like as long as you got Opta, Open ID, and Entra ID, I think those would be the primary three. Vogel, Daniel, have you worked with other SSO providers? I've heard like JumpCloud or something like that, but.

Daniel Rodriguez   12:56
Let me see, I mean, there's AWS, there's Ping Identity, there's...

Chance Clark   13:02
Yeah.

Daniel Rodriguez   13:03
Uh, I don't think...

Dhruval Patel   13:06
CW as well.

Daniel Rodriguez   13:06
I'm not even sure if someone just basically had Google Workspace in their IDP. I don't think they would actually work. I don't think Google is that powerful just yet. That'd be on the back burner.

Dhruval Patel   13:14
Yeah.

Caspar Vogel   13:14
Was Firebase also a solution? Is it something that they use or is Firebase only for the...

Daniel Rodriguez   13:18
I don't know.

Caspar Vogel   13:22
Access control and not a IDP.

Daniel Rodriguez   13:28
Let's see, let's do a quick search.

Chance Clark   13:34
Yeah, well, there's just a tonne of providers out there.

Daniel Rodriguez   13:36
Yeah, you can do Firebase, but I mean, yeah, enter ID, Okta. I would say AWS is probably the third one. Thing identity is not that popular anymore.

Caspar Vogel   13:37
Yeah.

Daniel Rodriguez   13:49
But you never know. Someone could come out of the woodwork, like, hey, I use Ping identity. I used to work there. It's like, no, you need to switch off it if you do use it.

Caspar Vogel   13:51
Yeah.

Dhruval Patel   13:52
Yeah.

Caspar Vogel   13:54
Eve.
Yeah.

Chance Clark   13:57
Yeah.

Caspar Vogel   13:58
I think it's also okay if we start, we say we start with the top three and then whenever a new customer comes in and requires it, we can work based on that. I think for me it would be great at some point to, if you could walk me through the setup just on the...

Daniel Rodriguez   14:05
Yeah.

Dhruval Patel   14:06
Yeah.

Caspar Vogel   14:16
And.
how that looks on your end because how it was done in the past is often.
We would.
Build the APIs in for the user service, but wouldn't really know how it would be set up.
from the IT team. So if at some point we could have a...
If I could just look over your shoulder while we would set that up, that would be amazing.

Daniel Rodriguez   14:53
Yeah, I mean, I can show you like I was working on, so I forget. I can just show you like for a random app that I can pull up really quickly.

Caspar Vogel   14:59
Yeah.

Chance Clark   15:04
Yeah, and the beauty is we have Okta, so we can at least get going with Okta to test everything out and have a baseline.

Daniel Rodriguez   15:05
See.

Caspar Vogel   15:09
Yeah.
Great.
Yeah, I think the sweet part is when I get to speak to you, it also...
gives me a lot of a head start for customer interviews. So that's why I also wanted to speak with you first is I don't sound that stupid when I speak that to the customer because some of the questions I already got to ask you are some feedback.

Chance Clark   15:29
Yeah.
Well, keep in mind, Javal and I are customer facing, so if you ever need us to support you on a phone call, we can certainly do that.

Caspar Vogel   15:49
Sounds good. As soon as we are, the idea is we...
when we work on the solution, like if we have a concept on how we want to integrate that, I would love to present that to you and get your first feedback. And then later when we get to present those ideas to the customer, we can cheque if.

Chance Clark   16:11
Cool.

Caspar Vogel   16:16
If we could do that together, and that would, of course, be great, yeah.

Chance Clark   16:18
Of course, yeah, we're here to support you.

Daniel Rodriguez   16:21
Mhm.
Yeah, so just a few things that we really need, I guess, from the skin connection. It's super easy, like either, you know, if your API is already set up with Okta, like if Okta's hosting your application, they might have just said skin, but usually it's almost like a custom integration for kind of like third, like...
I guess lesser known apps, so we're gonna need basic scan connector, base URL, unique identifier. The API has gotta be able to, like, if not able to do one of these, then we just gotta make sure. So, usually it's just a update, like update users, push groups, update roles.
Um...
Whoever sets up the API is basically going to need to be an admin of the account too. So I'm not sure if you want to do an individual, you want to create a unique account that only manages, you know, maybe just this instance or whatever you guys are setting up.

Chance Clark   17:05
Ah.

Daniel Rodriguez   17:21
We might want to, I'm not sure. Go ahead, go ahead.

Caspar Vogel   17:21
And the sorry, and the options are, are they optional? Um, so you could...
We go import new users and profile updates, push new users.

Daniel Rodriguez   17:33
So these ones, yes, these ones are optional. These ones we have to have, like we need to have those. So.

Caspar Vogel   17:37
Yes, of course, yeah, yeah.

Daniel Rodriguez   17:40
So usually I'd recommend that we are able to do all of these.

Caspar Vogel   17:40
But...
We should be able to do them. I'm just asking, is there a reason to not push groups or push profile updates?

Daniel Rodriguez   17:46
Mhm.

Caspar Vogel   17:55
from.
What are your what are your initial thoughts? Is it is it normal to either click all or yeah?

Daniel Rodriguez   18:02
Yeah.
It's usually normal, like these first four are probably the normal ones and import groups. Like, it's like if you want that group to disappear after, like, let's say, you know, someone imported a special group or, you know, we want that group to go away as we deprovision the accounts, like, okay, let's take that group back.

Caspar Vogel   18:21
Good.

Daniel Rodriguez   18:23
No.

Caspar Vogel   18:23
Okay.
Cool.

Chance Clark   18:26
I think push profile updates is also critical for privacy reasons, so keep that in mind.

Daniel Rodriguez   18:30
Yeah, now looking at it, I would just do, I would just do the first three. It's like, hey, this is like all the profile stuff, like any groups. Maybe we just crank that on that side and we add into the group.
On on a instance, I'd say.

Chance Clark   18:44
I would also add push groups because our customers, like Caspar was saying, they're more sensitive about things such as segregation of duties. So if a marketer is moving from one marketing group to another, for us, you know, our marketing team is 3 people.

Daniel Rodriguez   18:57
Okay.

Chance Clark   19:03
But you know, our customers, they have thousands and thousands of marketers and their segregation of duties requirements are strong for a variety of reasons.

Caspar Vogel   19:13
Do you know if push groups means also creating new groups in the instance in up tempo? If you would if you would click here push groups or is it more the updating the membership to the groups?

Daniel Rodriguez   19:14
Okay.

Caspar Vogel   19:31
Do you know that?

Daniel Rodriguez   19:32
I have to look more into that, basically.

Caspar Vogel   19:35
The the yeah.
The reason why I'm asking is...

Daniel Rodriguez   19:38
I think it's just a group specified to the application itself. So it's allowing that group to be pushed to the application itself. That's my best guess right now.

Chance Clark   19:48
Yeah, that's the way I've usually seen it. So you would create the groups you would want in up tempo in Okta or your IDP, and you would manage those groups within Okta or the IDP itself. And so instead of someone going into up tempo and adding someone to admin or adding someone to

Caspar Vogel   19:48
Yeah.
Mmh.

Chance Clark   20:07
marketer, advertiser, what I don't know the groups. I'm just making stuff up. You would just do that from Okta instead.

Caspar Vogel   20:14
Yeah.

Chance Clark   20:14
And then it pushes those into uptempo and then from uptempo you assign the permissions to that group.

Daniel Rodriguez   20:15
Yes, Yep.

Caspar Vogel   20:21
Got it, got it, got it.

Daniel Rodriguez   20:21
Yeah, that's 100% right. Just looked at the definition.

Caspar Vogel   20:25
That's also how I would understand it, and that makes perfect sense. I was just...
nervous about, let's say you want to create an admin group in Okta, and then automatically you have an admin group in UpTempo, which would be hard because you would have to know the roles or the permissions linked to the group in Okta, which I wouldn't know how to.

Daniel Rodriguez   20:39
Eve.
Yeah.

Caspar Vogel   20:52
Or just the logical concept of how would they know about that? No, but if it's if it's more about who's in the group, makes makes perfect sense. Yeah, yeah, then I agree, yeah.

Chance Clark   21:03
Right, so.
Yeah, so Okta's not going to assign the permissions. It's just going to make the group and push it to up tempo. And then from there, you assign the permissions to the group. I would look into how you would handle admin groups. Oftentimes, you want the admin groups and admin users to be local. In the event, like let's say Okta becomes...
inaccessible or a certificate expires and you have to go into up tempo and change something. If everyone is is an I, you know, a federated user by Okta, then you lose control of the app and that requires up tempo to intervene.

Caspar Vogel   21:41
Mhm.

Chance Clark   21:46
So oftentimes, you'll have like what's called a super user. You know, not all your admin users have to have local access, but you need to at least have one local admin that's a super user.

Caspar Vogel   22:00
Yeah.
Makes sense, yeah.
Cool. And Daniel, do you have examples for groups that you could show in Okta right now? Or if not, it's also okay. I was just curious if...

Daniel Rodriguez   22:18
I mean, yeah, this is like, we only have probably one example right now, but...

Chance Clark   22:25
Yeah, our company is kind of, since our company is small, we don't really have that, you know, that requirement. So it's kind of like, you know, we have three or four people on marketing. They're all doing the same stuff, right? So.

Caspar Vogel   22:31
Yeah, sure.
Yeah.
Idiot.
Makes makes makes perfect sense. I was just wondering if you if you had a a group.

Daniel Rodriguez   22:46
Yeah, so basically how we control Google right now is, so the groups themselves can't, I don't think I have it set up to at least provision admin rights if they're added to their group, but at least I know who's who. It's like, all right, you know, you have access to, you know, more privileges within Google, where as compared to 127 users, like, no, you're just getting a standard licence without any additional permissions.

Caspar Vogel   22:58
Dias.
Got it.
Nice.

Daniel Rodriguez   23:10
So that's why I would recommend setting it up.

Chance Clark   23:11
You.
You could also show them Gong. I think that's the only other place I've seen it.

Daniel Rodriguez   23:16
Think Gong does Gong have another one, so.
Groups. Oh yeah, so Gong has a bunch of these. These all come from AD though, but this is before my time, but they definitely, I mean, they definitely set these up with more like defined, probably like, I don't know, logic statements, but like, hey, if like if you're in this group, you're only going to get access to so much.

Chance Clark   23:37
But...

Caspar Vogel   23:37
Yeah.
Nice.

Daniel Rodriguez   23:48
So...

Chance Clark   23:48
Right. So yeah, so these groups are also in Gong. Users are assigned to these groups via AD slash Okta. Just ignore the AD part. That just makes things more complicated. And based on what group you're in here in Okta, that will define what permissions you have in Gong.

Caspar Vogel   24:06
Yeah, perfect. I just wanted to see how it looks in Okta. Thanks. Yeah, thanks. This already helped me a lot. I really hope that we can start working on this soon. We are a bit, let's say, covered in topics that need to be done for Q2.
And, but I hope that we can, we can, we can start with this latest in Q3, maybe if we're lucky, very lucky.

Chance Clark   24:32
Yeah.
Okay, let's keep, definitely keep my team aligned because this is something I have on our risk registry. It's just not on our roadmap yet. But I imagine it is going to be a big project for our team coming H2 or H1 next year to get, you know, get our internal users federated in Okta across customer tenants. And

Caspar Vogel   24:45
Yeah.

Chance Clark   24:59
So it's going to require and potentially some budget on our end as well to do it. So we're just keep us in the loop of how far, you know, as you're making progress and when you expect to need us to start intervening and so we can start planning accordingly.

Caspar Vogel   25:00
Sure.
Yeah.
Yeah, yeah.
Sounds, sounds great, and if, if you, if anything changes on the, let's say, urgency from customer side, please, please also let me know, then I can adjust the prioritisation accordingly.

Chance Clark   25:32
Yeah, I'll just say, yeah, if we ever get audited by a customer and they find out how the authentication works, it's going to become a priority. So it's not good. So it's one of those things we are unfortunately having to sweep under the rug, but, and that's where we are.

Daniel Rodriguez   25:43
Yeah.

Caspar Vogel   25:47
Yeah.
Yeah, I hope we can we can clean that up over and over, step by step.

Chance Clark   25:54
Okay.

Caspar Vogel   25:55
move towards that. And thanks for making time. This helped me a lot. Have a great day.

Chance Clark   25:58
The.
Of course. All right. Take course. Take care. Bye.

Daniel Rodriguez   26:01
Yeah, no worries.

Dhruval Patel   26:03
Thanks, Eve.

Caspar Vogel   26:03
Thank you. Bye.

Daniel Rodriguez   26:05
See ya.

Caspar Vogel stopped transcription
