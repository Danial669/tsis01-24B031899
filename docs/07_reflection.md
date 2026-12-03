# Reflection (400-600 words)

## From first prompt to launch

I started with the assignment slides and the submission guide and asked an AI assistant to plan the work before writing any code. The first answer separated what the assistant could produce from what only I can do: creating the GitHub repository, the InfinityFree account, testing with another person and meeting the teacher. I then gave my real facts: my university, major, school, interests, six subjects and my email. The assistant built a first version quickly: a single dark, terminal-style page with sections for introduction, education, subjects, interests, a project, plans, contact and privacy, with Kazakh, Russian and English text in one dictionary file.

The first version looked finished, but it was not. When I looked at the screenshot, the small section labels such as "01 / education" stayed in English in the Russian and Kazakh versions. That is exactly the "untranslated text" the assignment counts as incomplete. Later an AI review found a second problem that my own test had missed: on tablet-sized windows the language buttons were pushed outside the screen, and a style rule that hid horizontal scrolling made my test pass anyway. I fixed the breakpoint and removed that rule.

## What I verified

I ran 27 automated browser checks in Chromium: switching to each language, the changed `html lang`, persistence after reload, all eight sections, the mobile menu, 375 px width without scrolling, alt text, contrast, a blocked storage case, the 404 page, same-origin requests and a scan for secrets and phone numbers. Every acceptance criterion has at least one test. I did not trust the AI review blindly: I reproduced four findings in a browser, accepted eight, corrected four and rejected four. For example, I rejected the idea to add details about Object-Oriented Programming that I had not written myself, because that would be an invented claim.

## Remaining limitations

At this moment the site is not yet deployed, so the HTTPS and hosting checks, the manual test with another person and the five teacher checkpoints are still to be done and are marked as such in the documents. Only Chromium was tested; Firefox and Safari were not. The Kazakh and Russian text was drafted by AI, so I must read it carefully myself, including the spelling of my surname in Kazakh. The page has no photo and no list of achievements because I did not provide any I wanted to publish. All pages depend on JavaScript for Kazakh and Russian text, and search engines that do not run scripts will see English only.

## Next improvement

The next step is to finish the real-world part: deploy to InfinityFree, run the same tests against the public address, test with a classmate on a phone and fix what they find. After that I would add a short projects page with a safe public link and, if I want, a photo with a proper license, and I would move each language to its own address so that search engines can index them separately.
