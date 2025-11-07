param(
    [string]$ProjectDir = ".",
    [string]$RemoteUrl,
    [switch]$Push
)

# Resolve the project path safely (PowerShell 5.1 compatible)
$projectItem = Get-Item -LiteralPath $ProjectDir -ErrorAction SilentlyContinue
if ($projectItem) {
    $projectPath = $projectItem.FullName
} else {
    Write-Error "Project directory '$ProjectDir' does not exist."
    exit 1
}

Write-Host "Project path: $projectPath"

# Example: Build/assemble step (customize as needed)
Write-Host "Assembling project..."
# Replace this with your actual assembly commands
# e.g., dotnet build, npm build, etc.
# Example:
# dotnet build $projectPath

# Git operations (optional)
if ($RemoteUrl) {
    # Check if this is a git repository
    $gitDir = Join-Path $projectPath ".git"
    if (-not (Test-Path $gitDir)) {
        Write-Host "Initializing new Git repository..."
        git init $projectPath
    }

    # Add remote if not already added
    $remotes = git -C $projectPath remote
    if (-not ($remotes -contains "origin")) {
        git -C $projectPath remote add origin $RemoteUrl
    }

    Write-Host "Adding files and committing..."
    git -C $projectPath add .
    git -C $projectPath commit -m "Automated commit"

    if ($Push) {
        Write-Host "Pushing to remote $RemoteUrl..."
        git -C $projectPath push -u origin master
    }
}

Write-Host "Done."
