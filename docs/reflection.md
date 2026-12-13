# Reflection – MTM6302 Final Project
# As the developer (Curious Cat Café)

# A decision or challenge: 

The biggest decision came from my instructor, who asked me to limit bookings to 7 days ahead and make every booking exactly 1 hour. This went against part of the client's brief, which had a length-of-stay dropdown. I documented it as an instructor-approved change and told my client. It made the app simpler and more achievable: I removed the dropdown and the logic for long stays clashing with later bookings, and users who want more time just book the next hour.

A technical challenge was that my CSS stopped working partway down the page, and later my HTML file was missing sections after a copy and paste. I learned to narrow down where things stop working (the styles worked up to one point, so the problem had to be just after it) and to check my files carefully, especially that HTML ends with </html>.

# What I learned: 

I learned how to plan the data and functions first which was done in Milestone 2. I leanred how one shared function (isSeatFree()) avoids repeating the same rule in three places and how Local Storage works with JSON.stringify() and JSON.parse() amd why it is important to check for broken data. I also learned why real buttons and visible focus matter for keyboard users.
  
Writing a brief and then being given someone else's showed me how important clear requirements are. Like how some parts of the Curious Cat Café brief were open to interpretation, like opening hours and how long people could stay, and it made me realize my own brief probably had gaps too. 


# As the client (Lost and Found)

Creating my brief: 

For Milestone 1, I wrote a client brief for a lost and found item log: an app that helps people keep track of items they've lent to someone or left somewhere, so they remember where their things are and who has them. My first idea was a recipe box app, but I switched to the lost and found idea because I felt a couple other students were doing a similar idea. 


# To write the brief, I:

- described who the app is for and what problem it solves
- defined [3–5] core features with IDs, such as [ex. F1 - Add an item (name, who has it or where it was left, date), F2 Mark an item as returned, F3 View all items, F4 Delete an item]
- for each feature, explained what the user clicks or enters, what's required, what happens when it works, and what happens when information is missing
- separated the essential features from optional extras
- explained what the app should remember after a refresh using Local Storage, and how users can clear their data
- described my visual preferences and how it should work on a phone vs. a larger screen

The hardest part was thinking through every situation, like what should happen if someone submits an empty item name, because as the person with the idea, it all seemed obvious to me.

# What I learned as the client: 

Being on both sides of the project at once showed me how much a developer depends on a clear brief. When I read the Curious Cat Café brief, some things weren't decided, like opening hours, how far ahead people could book, and how many seats there were, so I had to ask questions and make documented assumptions. That made me realize my own brief probably had gaps too, like whether returned items should stay in the list or disappear. Next time I write requirements, I'd include specific limits and examples so the developer doesn't have to guess.

# Overall

Taking on both roles at the same time showed me that building an app is as much about communication as it is about code. As the developer, I learned to turn a client's ideas into a clear plan, to ask questions instead of guessing, and to write down my decisions so others could follow them. As the client, I saw how much a developer depends on clear, specific requirements.

On the technical side, this project brought together everything from the course: variables, objects, functions, logic, DOM updates, events and Local Storage, working together in one real app. Planning the data and functions in Milestone 2 made the final build much smoother, and testing every feature step by step helped me catch problems before submitting.
