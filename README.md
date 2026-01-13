# IMXplorer

索尼（Sony）的IMX系列（以及最新的LYTIA系列）CMOS图像传感器种类繁多，涵盖了从手机、汽车、安防到工业机器视觉等多个领域。建立一个结构化的数据库和对比平台非常有价值。

该平台应包含以下核心模块：
1. 参数大表 (The Master List): 包含型号、尺寸、像素、技术架构等基础数据。
2. 应用分类 (Categories)
3. 对比引擎 (Versus Mode): 允许用户选择两款传感器进行参数PK（如：IMX989 vs LYT-900）。
4. 技术术语库 (Tech Glossary): 解释什么是Starvis 2, Pregius S, Exmor T, Lytia等。


# data from
爬取这几个网站所有的imx数据pdf到本地data中
1. `https://www.sony-semicon.com/cn/products/is/industry/selector.html` 产业用图像传感器
2. `https://www.sony-semicon.com/cn/products/is/security/security.html` 安防相机用图像传感器
3. `https://www.sony-semicon.com/cn/products/is/industry/rolling-shutter.html` 卷帘快门方式图像传感器
4. `https://www.sony-semicon.com/cn/products/is/camera/index.html` 民用相机用图像传感器