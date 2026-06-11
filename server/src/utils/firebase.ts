var admin = require("firebase-admin");

var serviceAccount = require("path/to/serviceAccountKey.json");

admin.initializeApp({
  "type": "service_account",
  "project_id": "test-push-notification-1ae52",
  "private_key_id": "d8847a625225d231309745d9e0e78c9fd60eae84",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDfZqkO+crW/7ZF\nDTUM5ef4F68H/S8w662dje8OTHxMdAESzGebQAL1E2/KkSbBzmrWiHHD0HPLrPUV\nxOcgUxk8UtQzfjbL16LibSJOAskZmdtnYQFdFrCQznix9ObPCBo+yrgFFjpC4Ts7\nbgi8iwoffyeTzNJRNe88HPZGg0LRXbJZ/pPW+iU6jvfAYEEd99pM6XS1afSdtEZa\nU//aXJQpQkkgVjZSLjmY4Cbx5cYatQ8UJ3/lM19Y+hIJLInhu5cgSC3ByvSfp7e8\n9x9f7m2P0FQyLZ5D+c/rYD7PSxt+uJm9DmvSpPCruNZFc0rIc1cZcuclXUI9A5J4\nwsE9z6OhAgMBAAECggEAI/St+Q8TKo91kp+RjkXik/eb4DlLwx/rjZQuiaqdxuBU\n2+WyNzaSQ0ehkoTSLBdA8s57IP0H5hwsRhiu6nD1etQJ+0+xGhXWzYKrJssj+s7c\nlULzqTvhpyzUGDBGhcPUFY8jFw6AygreMa6AEXh/ZJpekFdC8ncvzgkLSkYOFwwk\njUAaZfLO41l/sxVTBL/1/Ue3RCJc0n+N8SUo2q1EcmMWbXjcZO9GAmtxXsm82yWO\npZYbvifzjXLGnp2xNSSasgnA2JsHuWMDwH16A9fR9cm8e0mkoXcEelI2Sfy6EuqT\nhKXmdGl+8Hm187IwTmbLyOmgCdy13SmnZiHrh1tPwQKBgQD0GmPNEDhGgCHif3is\n4f5p24+ult5Z2AO6gsyMwLgV1sfsQa5EEQRwUVaK7UYGa1dzwWfJJ2RUR8ezlWxy\n4Tq5Yf3o4pQorwd2swTEnzpgNVYEj55sSTNQCvI/PomBXUd/+fi7vGMepuusbMJ7\nDvB/CmrrqmjSUiGZsZ6OtaUebQKBgQDqSfnsZMY35HPN+5CLWYLvZLBbJAoTna77\nd4ns16x5q7SwJpwOp8jtD5WOLbXkQ0HMXpMGVzPeLqcOtzag+x644sgDxWTN9/AG\ntK49mMJHdx+uKoRTAil5Vv8FYqrJatGKAWArhD/92eBTjoSj1IVpfdzCNyzAD2WA\nZ2N0B6kJhQKBgQDttx1lv9vt3C4jctvEELk/wY/lCAs1F0ZaRbKJh8w9iFJdY4Ef\nzCq0bqGG3ZaJ/dLGaZx2qiPsZ5K08lkQbwJPMnygZLa//+OW1rNX/3BL7OT9wBcZ\ngRe1ZVOP/4jNMFfG61otCULFwOxVl/y09lGChlSld+homY8bK3wrof1Q6QKBgGf7\nw0fPBkbCRz+RunqOlNVpS/h3i11fa81CJd4PbwZlVgGkcTjz8PJ+KzN6SDNyQl7R\nTtHOnD+tVwnp+P4D1oPaa0l5L59WvppLUNYX2YpcbZwgVLB+0id/nBooy4IvvaZR\nq/xEax5gt/Z915La/QdwDC3KzTrE2pjdyj8yMyz9AoGBAI/8/YX+FYdmI4dofb/4\nmS8bVHPzjuExV9XP+u/EiUjUBFoHec6i9oP4CwW/9o+M4DCWwQuSMh129l/79XMw\nAdSj3Qox1aQ0S2KjAU6wRreOdZSEX7pgUXm87deb1VEXO33FNib6Ttoe+tGVuW8p\nzmNTayjbsNfO9kbtz1BLl/UI\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-fbsvc@test-push-notification-1ae52.iam.gserviceaccount.com",
  "client_id": "102296649525582500772",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40test-push-notification-1ae52.iam.gserviceaccount.com",
  "universe_domain": "googleapis.com"
});
