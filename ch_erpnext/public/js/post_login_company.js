console.log("✅ post_login_company.js loaded");

// 🔑 session flag (clears on logout / browser close)
const SESSION_KEY = "__company_dialog_shown__";

// 🔥 ERPNext 15 – reliable Desk hook
frappe.router.on("change", () => {
    // Wait until boot is ready
    if (!frappe.boot || !frappe.session || !frappe.session.user) return;

    if (frappe.session.user === "Guest") return;

    // ❌ Skip System Manager
    if (frappe.user.has_role("System Manager")) return;

    // ❌ Already shown in this login session
    if (sessionStorage.getItem(SESSION_KEY)) return;

    // ✅ Mark as shown
    sessionStorage.setItem(SESSION_KEY, "1");

    // Delay to ensure UI is ready
    setTimeout(show_company_dialog, 300);
});

function show_company_dialog() {
    let dialog = new frappe.ui.Dialog({
        title: "Select Company, City and Zone",
        fields: [
            {
                label: "Company",
                fieldname: "company",
                fieldtype: "Link",
                options: "Company",
                reqd: 1
            },
            {
                label: "City",
                fieldname: "city",
                fieldtype: "Link",
                options: "City"
            },
            {
                label: "Zone",
                fieldname: "zone",
                fieldtype: "Link",
                options: "Zone"
            }
        ],
        primary_action_label: "Enter Application",
        primary_action(values) {
            frappe.call({
                method: "ch_erpnext.api.set_login_context",
                args: values,
                callback() {
                    dialog.hide();
                    location.reload(); // reload desk with context
                }
            });
        }
    });

    dialog.show();

    // 🔒 Mandatory – no close
    dialog.$wrapper.find(".modal-header .close").hide();
}
