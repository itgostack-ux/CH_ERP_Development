import frappe

def enforce_company_selection():
    if frappe.session.user == "Guest":
        return

    # Allow login & assets
    if frappe.local.request.path.startswith((
        "/api/method/login",
        "/assets",
        "/files"
    )):
        return

    # System Manager bypass
    if "System Manager" in frappe.get_roles():
        return

    company = frappe.defaults.get_user_default("company")

    # 🚫 HARD BLOCK
    if not company:
        frappe.throw(
            "Company selection required",
            frappe.PermissionError
        )
