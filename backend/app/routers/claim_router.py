from fastapi import APIRouter

router = APIRouter()

claims = []

@router.get("/")
def get_claims():
    return claims

@router.post("/")
def add_claim(claim: dict):
    claims.append(claim)
    return {"message": "Claim Added"}