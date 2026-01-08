import frappe

@frappe.whitelist()
def set_login_context(company, city=None, zone=None):
    user = frappe.session.user

    # 🔐 Permission check
    if "System Manager" not in frappe.get_roles(user):
        if not frappe.has_permission("Company", "read", company):
            frappe.throw("You are not allowed to access this company")

    # ✅ Set defaults (ERPNext standard)
    frappe.defaults.set_user_default("company", company, user)

    if city:
        frappe.defaults.set_user_default("city", city, user)

    if zone:
        frappe.defaults.set_user_default("zone", zone, user)

    frappe.db.commit()
    return {"status": "success"}
