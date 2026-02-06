import router from "@/router"
import { createResource } from "frappe-ui"

export const employeeResource = createResource({
	url: "hrms_15.api.get_current_employee_info",
	cache: "hrms_15:employee",
	onError(error) {
		if (error && error.exc_type === "AuthenticationError") {
			router.push("/login")
		}
	},
})
