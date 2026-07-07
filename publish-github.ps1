$ErrorActionPreference = "Stop"

$env:Path = "C:\Program Files\Git\cmd;C:\Program Files\Git\bin;C:\Program Files\GitHub CLI;" + $env:Path

Write-Host "Checking GitHub login..."
$auth = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
  Write-Host "GitHub login required. Opening browser..."
  Start-Process "https://github.com/login/device"
  gh auth login -h github.com -p https -w
}

$userJson = gh api user
$user = $userJson | ConvertFrom-Json
$name = if ($user.name) { $user.name } else { $user.login }
$email = "$($user.id)+$($user.login)@users.noreply.github.com"

Write-Host "Creating commit as $name <$email>..."
git -c "user.name=$name" -c "user.email=$email" commit -m "Initial commit: AI Smarter landing page"
git branch -M main

Write-Host "Creating public GitHub repository and pushing..."
gh repo create ai-smarter-landing --public --source=. --remote=origin --push

Write-Host "Done! Repository URL:"
gh repo view --json url --jq .url
