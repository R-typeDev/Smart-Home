
from fastapi import APIRouter
from fastapi.responses import FileResponse

from config import WEB_DIR


router = APIRouter()


@router.get("/")
@router.get("/dashboard")
@router.get("/dashboard/")
@router.get("/devices")
@router.get("/devices/")
@router.get("/devices/add")
@router.get("/devices/add/")
@router.get("/network")
@router.get("/network/")
@router.get("/network/topology")
@router.get("/network/topology/")
@router.get("/network/devices")
@router.get("/network/devices/")
@router.get("/network/connections")
@router.get("/network/connections/")
@router.get("/network/diagnostics")
@router.get("/network/diagnostics/")
@router.get("/extensions")
@router.get("/extensions/")
@router.get("/extensions/integrations")
@router.get("/extensions/integrations/")
@router.get("/extensions/integrations/tplink")
@router.get("/extensions/integrations/tplink/")
@router.get("/extensions/integrations/tplink/router")
@router.get("/extensions/integrations/tplink/router/")
@router.get("/extensions/integrations/tuya")
@router.get("/extensions/integrations/tuya/")
@router.get("/extensions/integrations/tuya/cloud")
@router.get("/extensions/integrations/tuya/cloud/")
@router.get("/extensions/integrations/tuya/local")
@router.get("/extensions/integrations/tuya/local/")
@router.get("/settings")
@router.get("/settings/")
def app_page():
    return FileResponse(WEB_DIR / "index.html")


@router.get("/devices/item/{device_id}")
@router.get("/devices/item/{device_id}/")
def device_detail_page(device_id: str):
    return FileResponse(WEB_DIR / "index.html")


@router.get("/network/item/{device_id}")
@router.get("/network/item/{device_id}/")
def network_device_detail_page(device_id: str):
    return FileResponse(WEB_DIR / "index.html")
