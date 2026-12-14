import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt


def _add_cors_headers(response):
    response["Access-Control-Allow-Origin"] = "*"
    response["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    response["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    return response


@csrf_exempt
def health_check(request):
    if request.method == "OPTIONS":
        return _add_cors_headers(JsonResponse({}, status=200))
    if request.method != "GET":
        return _add_cors_headers(JsonResponse({"error": "Method not allowed"}, status=405))
    return _add_cors_headers(JsonResponse({"status": "ok"}))


@csrf_exempt
def public_pages(request):
    if request.method == "OPTIONS":
        return _add_cors_headers(JsonResponse({}, status=200))
    if request.method != "GET":
        return _add_cors_headers(JsonResponse({"error": "Method not allowed"}, status=405))

    data = {
        "brand_name": "LionLink",
        "banner": {
            "title": "Smart Real Estate Brokerage Management",
            "subtitle": "Manage listings, clients, and brokerage workflows smoothly.",
            "image_url": "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
        },
        "sections": [
            {
                "id": "properties",
                "heading": "Featured Brokerage Solutions",
                "description": "Streamlined property tracking, client follow-ups, and transparent deal management.",
            },
            {
                "id": "why-lionlink",
                "heading": "Why LionLink",
                "description": "Built for modern real estate teams on both desktop and mobile devices.",
            },
        ],
    }
    return _add_cors_headers(JsonResponse(data))


@csrf_exempt
def submit_enquiry(request):
    if request.method == "OPTIONS":
        return _add_cors_headers(JsonResponse({}, status=200))

    if request.method != "POST":
        return _add_cors_headers(JsonResponse({"error": "Method not allowed"}, status=405))

    try:
        payload = json.loads(request.body.decode("utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError):
        return _add_cors_headers(JsonResponse({"error": "Invalid JSON"}, status=400))

    name = (payload.get("name") or "").strip()
    phone = (payload.get("phone") or "").strip()
    email = (payload.get("email") or "").strip()
    message = (payload.get("message") or "").strip()

    if not name or not phone or not email or not message:
        return _add_cors_headers(
            JsonResponse({"error": "All fields (name, phone, email, message) are required."}, status=400)
        )

    return _add_cors_headers(
        JsonResponse(
            {
                "status": "success",
                "message": "Enquiry submitted successfully.",
                "enquiry": {
                    "name": name,
                    "phone": phone,
                    "email": email,
                    "message": message,
                },
            },
            status=201,
        )
    )