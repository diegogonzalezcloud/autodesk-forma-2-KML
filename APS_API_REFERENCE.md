# APS API reference for the planned Assets write phase

These are the reference endpoints supplied for the next phase. The current application only reads Assets.

| Method | Endpoint | Purpose | Reference |
|---|---|---|---|
| POST | `/construction/assets/v2/projects/{projectId}/assets:batch-create` | Create multiple assets | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-assets-batch-create-POST-v2/ |
| GET | `/construction/assets/v2/projects/{projectId}/assets` | Get assets | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-assets-v2-GET/ |
| POST | `/construction/assets/v1/projects/{projectId}/categories` | Create asset category | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-categories-POST/ |
| GET | `/construction/assets/v1/projects/{projectId}/categories` | Get asset categories | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-categories-GET/ |
| POST | `/construction/assets/v1/projects/{projectId}/status-step-sets` | Create status set | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-status-step-sets-POST/ |
| GET | `/construction/assets/v1/projects/{projectId}/status-step-sets` | Get status sets | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-status-step-sets-GET/ |
| POST | `/construction/assets/v1/projects/{projectId}/custom-attributes` | Create custom attribute | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-custom-attributes-POST/ |
| GET | `/construction/assets/v1/projects/{projectId}/custom-attributes` | Get custom attributes | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-custom-attributes-GET/ |
| PATCH | `/construction/assets/v2/projects/{projectId}/assets:batch-patch` | Update multiple assets | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-assets-batch-patch-PATCH-v2/ |
| POST | `/construction/assets/v2/projects/{projectId}/assets:batch-delete` | Delete multiple assets | https://aps.autodesk.com/en/docs/acc/v1/reference/http/assets-assets-batch-delete-v2-POST/ |
| POST | `/construction/issues/v1/projects/{projectId}/issues` | Create issue | https://aps.autodesk.com/en/docs/acc/v1/reference/http/issues-issues-POST/ |
| GET | `/construction/issues/v1/projects/{projectId}/issues` | Get issues | https://aps.autodesk.com/en/docs/acc/v1/reference/http/issues-issues-GET/ |
| GET | `/construction/issues/v1/projects/{projectId}/issue-types` | Get issue types | https://aps.autodesk.com/en/docs/acc/v1/reference/http/issues-issue-types-GET/ |
| GET | `/construction/issues/v1/projects/{projectId}/issue-root-cause-categories` | Get issue root cause categories | https://aps.autodesk.com/en/docs/acc/v1/reference/http/issues-issue-root-cause-categories-GET/ |
| GET | `/construction/issues/v1/projects/{projectId}/issue-attribute-definitions` | Get issue custom fields | https://aps.autodesk.com/en/docs/acc/v1/reference/http/issues-issue-attribute-definitions-GET/ |
| PATCH | `/construction/issues/v1/projects/{projectId}/issues/{issueId}` | Update issue | https://aps.autodesk.com/en/docs/acc/v1/reference/http/issues-issues-issueId-PATCH/ |
| GET | `/construction/issues/v1/projects/{projectId}/issues/{issueId}` | Get issue details | https://aps.autodesk.com/en/docs/acc/v1/reference/http/issues-issues-issueId-GET/ |
