#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use std::{fs, io::Read};
use rfd::FileDialog;

#[tauri::command]
async fn open_text() -> Result<Option<(String, String)>, String> {
    tauri::async_runtime::spawn_blocking(|| {
        let Some(path) = FileDialog::new().set_title("打开 UTF-8 文件")
            .add_filter("文本和数据", &["txt","json","csv","sql","log","md","xml","js","ts","html","css","yaml","yml"])
            .add_filter("所有文件", &["*"]).pick_file() else { return Ok(None) };
        let name = path.file_name().unwrap_or_default().to_string_lossy().into_owned();
        let mut bytes = Vec::new();
        fs::File::open(path).map_err(|_| "无法打开文件")?.take(262145)
            .read_to_end(&mut bytes).map_err(|_| "无法读取文件")?;
        if bytes.len() > 262144 { return Err("文件超过 256 KiB，请先拆分".to_string()); }
        let text = String::from_utf8(bytes).map_err(|_| "文件不是 UTF-8 文本")?;
        Ok(Some((name, text.trim_start_matches('\u{feff}').to_owned())))
    }).await.map_err(|e|e.to_string())?
}

#[tauri::command]
async fn save_text(text: String, ext: String) -> Result<bool, String> {
    if text.len() > 8000000 || !matches!(ext.as_str(), "txt"|"json"|"csv"|"sql") {
        return Err("不支持这种输出".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        let Some(path) = FileDialog::new().set_title("另存为")
            .add_filter("文本数据", &[ext.as_str()]).set_file_name(format!("my-dev.{}",ext))
            .save_file() else {return Ok(false)};
        if !path.extension().is_some_and(|p|p.to_string_lossy().eq_ignore_ascii_case(ext.as_str())) {
            return Err(format!("请以 .{} 为后缀保存",ext));
        }
        fs::write(path,text.as_bytes()).map_err(|_| "无法保存，请检查位置和权限".to_string())?;
        Ok(true)
    }).await.map_err(|e|e.to_string())?
}

#[tauri::command]
fn verify_ui(ok: bool) {
    // Only CI's explicit launch mode exits automatically.
    if std::env::args().any(|a|a=="--check-ui") {
        std::process::exit(if ok {0} else {3});
    }
}

#[tauri::command]
fn repository() -> Result<(),String> {
    open::that("https://github.com/wheosknddbdh293948-boop/my-dev").map_err(|e|e.to_string())
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![open_text, save_text, verify_ui, repository])
        .run(tauri::generate_context!())
        .expect("my dev could not start");
}
