
# Web Development Project 6 - Cosmic Dashboard Part 2

Submitted by: **Ana Oliveira**

This web app: **Cosmic Dashboard Part 2 is an interactive dashboard that explores NASA's Astronomy Picture of the Day (APOD) discoveries through data visualizations and individual detail pages.**

Time spent: **5** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Clicking on an item in the list view displays more details about it**
  - Clicking on an item in the dashboard list navigates to a detail view for that item
  - Detail view includes extra information about the item not included in the dashboard view
  - The same sidebar is displayed in detail view as in dashboard view
  - *To ensure an accurate grade, your sidebar **must** be viewable when showing the details view in your recording.*
- [x] **Each detail view of an item has a direct, unique URL link to that item’s detail view page**
  - *To ensure an accurate grade, the URL/address bar of your web browser **must** be viewable in your recording.*
- [x] **The app includes at least two unique charts developed using the fetched data that tell an interesting story**
  - At least two charts should be incorporated into the dashboard view of the site
  - Each chart should describe a different aspect of the dataset


The following **optional** features are implemented:

- [x] The site’s customized dashboard contains more content that explains what is interesting about the data
  - e.g., an additional description, graph annotation, suggestion for which filters to use, or an additional page that explains more about the data
- [ ] The site allows users to toggle between different data visualizations
  - User should be able to use some mechanism to toggle between displaying and hiding visualizations


The following **additional** features are implemented:

* [x] Automatically fetches NASA discoveries when the dashboard loads
* [x] Preserves dashboard data when navigating between pages
* [x] Includes sidebar navigation with smooth scrolling to dashboard sections
* [x] Displays formatted NASA explanations, credits, and original article links
* [x] Responsive dark-themed dashboard layout

## Video Walkthrough

Here's a walkthrough of implemented user stories:

[Watch the Video Walkthrough on Loom](https://www.loom.com/share/ae6fb0bef90548dfba4d3372bd92f967)

Video created with Loom.

## Notes

Challenges encountered while building the app included implementing dynamic routing with React Router, fetching the correct discovery based on its URL parameter, managing React state across different pages, and integrating Recharts to visualize NASA data. The astronomical subject categories are estimated through keyword matching rather than official NASA classifications.

## License

    Copyright 2026 Ana Oliveira

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
