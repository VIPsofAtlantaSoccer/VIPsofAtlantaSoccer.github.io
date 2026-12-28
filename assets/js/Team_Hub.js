// #################################################################################################
// Team Hub
// Turns the hub sections into tabs, and collapses each section to its first
// few items with a "See all / Show fewer" toggle.
// Without JavaScript, every section and item shows, stacked.
// #################################################################################################

document.addEventListener("DOMContentLoaded", function () {

    const Hub = document.querySelector(".team-hub");

    if (!Hub) {
        return;
    }

    const Tab_Bar = Hub.querySelector(".team-hub-tabs");
    const Tabs = Hub.querySelectorAll(".team-hub-tab");
    const Sections = Hub.querySelectorAll(".team-hub-section");

    // ---------------------------------------------------------------------------------------------
    // Tabs
    // ---------------------------------------------------------------------------------------------

    function Show_Tab(Tab_ID) {
        Tabs.forEach(function (Tab) {
            const Is_Active = Tab.dataset.tab === Tab_ID;
            Tab.classList.toggle("is-active", Is_Active);
            Tab.setAttribute("aria-selected", Is_Active ? "true" : "false");
        });

        Sections.forEach(function (Section) {
            Section.hidden = Section.dataset.tab !== Tab_ID;
        });
    }

    if (Tab_Bar && Tabs.length > 0) {

        Hub.classList.add("has-tabs");
        Tab_Bar.hidden = false;

        Tabs.forEach(function (Tab) {
            Tab.addEventListener("click", function () {
                Show_Tab(Tab.dataset.tab);
                history.replaceState(null, "", "#" + Tab.dataset.tab);
            });
        });

        // Open the tab named in the URL (e.g. /atlutd/#match-days), otherwise the first tab
        const Hash_Tab = window.location.hash.replace("#", "");
        const Has_Hash_Tab = Array.prototype.some.call(Tabs, function (Tab) {
            return Tab.dataset.tab === Hash_Tab;
        });

        Show_Tab(Has_Hash_Tab ? Hash_Tab : Tabs[0].dataset.tab);
    }

    // ---------------------------------------------------------------------------------------------
    // See all / Show fewer
    // ---------------------------------------------------------------------------------------------

    Sections.forEach(function (Section) {

        const Toggle_Wrap = Section.querySelector(".team-hub-toggle-wrap");
        const Toggle = Section.querySelector(".team-hub-toggle");

        if (!Toggle_Wrap || !Toggle) {
            return;
        }

        Section.classList.add("is-collapsed");
        Toggle_Wrap.hidden = false;

        Toggle.addEventListener("click", function () {

            const Is_Collapsed = Section.classList.toggle("is-collapsed");

            Toggle.textContent = Is_Collapsed ? Toggle.dataset.more : Toggle.dataset.less;

            // After collapsing, return to the tabs (or the section) so the reader keeps their place
            if (Is_Collapsed) {
                (Tab_Bar && !Tab_Bar.hidden ? Tab_Bar : Section).scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });
});
